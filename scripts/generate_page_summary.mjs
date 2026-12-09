import fs from 'fs';

const data = JSON.parse(fs.readFileSync('scripts/audit_report_full.json', 'utf8'));

const summaryByPage = {};

for (const [routePath, routeInfo] of Object.entries(data.routeResults)) {
  const pageName = routeInfo.name;
  summaryByPage[pageName] = {
    path: routePath,
    tabletPortrait: {
      hasDocOverflow: routeInfo.viewports['Tablet-Portrait (iPad Mini/9th)'].hasDocOverflow,
      scrollW: routeInfo.viewports['Tablet-Portrait (iPad Mini/9th)'].scrollW,
      clientW: routeInfo.viewports['Tablet-Portrait (iPad Mini/9th)'].clientW,
      overflowOffenders: routeInfo.viewports['Tablet-Portrait (iPad Mini/9th)'].docOffenders.map(o => o.selector),
    },
    tabletLarge: {
      hasDocOverflow: routeInfo.viewports['Tablet-Large (iPad Pro 1024px)'].hasDocOverflow,
      scrollW: routeInfo.viewports['Tablet-Large (iPad Pro 1024px)'].scrollW,
      clientW: routeInfo.viewports['Tablet-Large (iPad Pro 1024px)'].clientW,
    },
    mobileStandard: {
      hasDocOverflow: routeInfo.viewports['Mobile-Standard (iPhone 14/15)'].hasDocOverflow,
      scrollW: routeInfo.viewports['Mobile-Standard (iPhone 14/15)'].scrollW,
      clientW: routeInfo.viewports['Mobile-Standard (iPhone 14/15)'].clientW,
    },
    sections: routeInfo.viewports['Mobile-Standard (iPhone 14/15)'].sections.map((s, idx) => {
      const tabletSec = routeInfo.viewports['Tablet-Portrait (iPad Mini/9th)'].sections[idx] || {};
      const tabletLargeSec = routeInfo.viewports['Tablet-Large (iPad Pro 1024px)'].sections[idx] || {};
      return {
        index: s.index,
        heading: s.heading,
        headingTag: s.headingTag,
        mobileHeight: s.height,
        tabletHeight: tabletSec.height || 0,
        tabletLargeHeight: tabletLargeSec.height || 0,
        mobileLayout: s.layoutType,
        tabletLayout: tabletSec.layoutType || '',
        tabletCols: tabletSec.columnCount || 1,
        mobileCols: s.columnCount,
        cardCount: s.cardCount,
        mobileCardW: s.firstCardWidth,
        tabletCardW: tabletSec.firstCardWidth || 0,
        smallTapTargets: s.smallTapTargets || [],
        hasOverflowTablet: tabletSec.hasOverflow || false,
        hasOverflowMobile: s.hasOverflow || false,
      };
    })
  };
}

fs.writeFileSync('scripts/page_sections_summary.json', JSON.stringify(summaryByPage, null, 2));
console.log('Summary generated for', Object.keys(summaryByPage).length, 'pages.');
