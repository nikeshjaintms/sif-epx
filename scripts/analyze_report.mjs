import fs from 'fs';

const data = JSON.parse(fs.readFileSync('scripts/audit_report_full.json', 'utf8'));

console.log('Total routes tested:', Object.keys(data.routeResults).length);

for (const [routePath, routeInfo] of Object.entries(data.routeResults)) {
  console.log(`\n======================================================`);
  console.log(`ROUTE: ${routeInfo.name} (${routePath})`);
  console.log(`======================================================`);

  for (const vpName of ['Mobile-Standard (iPhone 14/15)', 'Tablet-Portrait (iPad Mini/9th)', 'Tablet-Large (iPad Pro 1024px)']) {
    const vp = routeInfo.viewports[vpName];
    if (!vp) continue;
    console.log(`\n  --- Viewport: ${vpName} (W: ${vp.clientW}px, ScrollW: ${vp.scrollW}px, Status: ${vp.hasDocOverflow ? '❌ OVERFLOW' : '✅ CLEAN'}) ---`);
    if (vp.hasDocOverflow) {
      console.log(`    ⚠️ Doc-level overflow elements (${vp.docOffenders.length}):`);
      for (const off of vp.docOffenders.slice(0, 5)) {
        console.log(`       - ${off.selector} (Right: ${off.right}px, Diff: +${off.diff}px) [${off.textPreview}]`);
      }
    }

    console.log(`    Sections Breakdown (${vp.sections.length} sections found):`);
    for (const sec of vp.sections) {
      const issues = [];
      if (sec.hasOverflow) issues.push(`OVERFLOW (${sec.sectionOffenders.join('; ')})`);
      if (sec.smallTapTargets && sec.smallTapTargets.length > 0) issues.push(`Small tap targets (${sec.smallTapTargets.join(', ')})`);
      
      console.log(`      Sec #${sec.index}: "${sec.heading.slice(0, 55)}" [${sec.headingTag || 'no-heading'}]`);
      console.log(`        Height: ${sec.height}px | Layout: ${sec.layoutType} (cols: ${sec.columnCount}) | Cards: ${sec.cardCount} (W: ${sec.firstCardWidth}px, H: ${sec.firstCardHeight}px)`);
      if (issues.length > 0) {
        console.log(`        ⚠️ Issues: ${issues.join(' | ')}`);
      }
    }
  }
}
