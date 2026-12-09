import playwright from '@playwright/test';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE_URL = 'http://localhost:3000';

const VIEWPORTS = [
  { name: 'Mobile-Small (iPhone SE)', width: 375, height: 667, isMobile: true, category: 'mobile' },
  { name: 'Mobile-Standard (iPhone 14/15)', width: 390, height: 844, isMobile: true, category: 'mobile' },
  { name: 'Mobile-Large (iPhone Plus)', width: 414, height: 896, isMobile: true, category: 'mobile' },
  { name: 'Tablet-Portrait (iPad Mini/9th)', width: 768, height: 1024, isMobile: true, category: 'tablet' },
  { name: 'Tablet-Standard (iPad Air 10th)', width: 820, height: 1180, isMobile: true, category: 'tablet' },
  { name: 'Tablet-Large (iPad Pro 1024px)', width: 1024, height: 1366, isMobile: false, category: 'tablet' },
];

const ROUTES = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services Directory', path: '/services' },
  { name: 'Service Detail (EPCM)', path: '/services/epcm' },
  { name: 'Service Detail (Process Automation)', path: '/services/process-automation' },
  { name: 'Products Catalog', path: '/products' },
  { name: 'Product Detail (Panel Range)', path: '/products/electrical-panel-range-pcc-mcc-imcc-amf' },
  { name: 'Infrastructure & Methodology', path: '/infrastructure-methodology' },
  { name: 'Quality & Safety', path: '/quality-safety' },
  { name: 'Industries', path: '/industries' },
  { name: 'Clients & Track Record', path: '/clients' },
  { name: 'Contact Us', path: '/contact' },
  { name: 'Home Variation 1', path: '/home-1' },
  { name: 'Home Variation 2', path: '/home-2' },
  { name: 'Home Variation 3', path: '/home-3' }
];

async function runAudit() {
  console.log('🚀 Starting Deep Responsive Audit across Tablet & Mobile Viewports...');
  const browser = await playwright.chromium.launch({
    headless: true,
    executablePath: CHROME_PATH,
  });

  const auditReport = {
    timestamp: new Date().toISOString(),
    viewports: VIEWPORTS,
    summary: {
      routesTested: ROUTES.length,
      viewportsTested: VIEWPORTS.length,
      totalPageRuns: ROUTES.length * VIEWPORTS.length,
      overflowIncidents: 0,
      smallTapTargetCount: 0,
    },
    routeResults: {}
  };

  const context = await browser.newContext({
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  // Test Hamburger Menu specifically
  console.log('\n--- Testing Header & Mobile Navigation Drawer ---');
  const navResults = {};
  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await page.waitForTimeout(800);

    const navState = await page.evaluate(() => {
      const header = document.querySelector('header');
      const hamburger = document.querySelector('header button[aria-label*="menu" i], header button[aria-label*="navigation" i], header button:has(svg.lucide-menu)');
      const desktopNav = document.querySelector('header nav.hidden, header nav:not(.fixed):not([role="dialog"])');
      const getAQuoteBtn = Array.from(document.querySelectorAll('header a, header button')).find(el => /get a quote|rfq|proposal/i.test(el.textContent));
      
      const headerBox = header ? header.getBoundingClientRect() : null;
      return {
        hasHeader: !!header,
        headerHeight: headerBox ? headerBox.height : 0,
        hamburgerVisible: hamburger ? (window.getComputedStyle(hamburger).display !== 'none' && hamburger.getBoundingClientRect().width > 0) : false,
        desktopNavVisible: desktopNav ? (window.getComputedStyle(desktopNav).display !== 'none' && desktopNav.getBoundingClientRect().width > 0) : false,
        hasQuoteButtonInHeader: !!getAQuoteBtn && window.getComputedStyle(getAQuoteBtn).display !== 'none',
      };
    });

    // Test opening the drawer if hamburger is present
    let drawerResult = null;
    if (navState.hamburgerVisible) {
      try {
        const hamburger = page.locator('header button[aria-label*="menu" i], header button[aria-label*="navigation" i], header button:has(svg.lucide-menu)').first();
        await hamburger.click();
        await page.waitForTimeout(400);

        drawerResult = await page.evaluate(() => {
          const drawer = document.querySelector('div[role="dialog"], [data-headlessui-state*="open"], nav.fixed, aside.fixed');
          const closeBtn = document.querySelector('button[aria-label*="close" i], button:has(svg.lucide-x)');
          const links = drawer ? Array.from(drawer.querySelectorAll('a')).map(a => a.textContent.trim()).filter(Boolean) : [];
          const bodyOverflow = window.getComputedStyle(document.body).overflow;

          return {
            drawerOpen: !!drawer,
            closeBtnFound: !!closeBtn,
            linksCount: links.length,
            sampleLinks: links.slice(0, 8),
            bodyLocked: bodyOverflow === 'hidden',
          };
        });

        // Close drawer
        const closeBtn = page.locator('button[aria-label*="close" i], button:has(svg.lucide-x)').first();
        if (await closeBtn.isVisible().catch(() => false)) {
          await closeBtn.click();
          await page.waitForTimeout(300);
        } else {
          await page.keyboard.press('Escape');
          await page.waitForTimeout(300);
        }
      } catch (err) {
        drawerResult = { error: err.message };
      }
    }

    navResults[vp.name] = { ...navState, drawer: drawerResult };
  }
  auditReport.navigationAudit = navResults;

  // Test MobileStickyBar specifically
  console.log('\n--- Testing Mobile Sticky Bar ---');
  const stickyBarResults = {};
  for (const vp of VIEWPORTS.filter(v => v.category === 'mobile')) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await page.waitForTimeout(600);

    const stickyState = await page.evaluate(() => {
      // Find mobile sticky bar
      const bottomBar = document.querySelector('[data-testid="mobile-sticky-bar"], .fixed.bottom-0, nav.fixed.bottom-0');
      if (!bottomBar) return { present: false };

      const rect = bottomBar.getBoundingClientRect();
      const style = window.getComputedStyle(bottomBar);
      const isVisible = style.display !== 'none' && rect.height > 0;
      const buttons = Array.from(bottomBar.querySelectorAll('a, button')).map(b => b.textContent.trim()).filter(Boolean);

      // Check main content padding bottom
      const main = document.querySelector('main');
      const mainPb = main ? window.getComputedStyle(main).paddingBottom : '0px';

      return {
        present: true,
        isVisible,
        height: rect.height,
        buttons,
        mainPaddingBottom: mainPb,
        hasSafeOverlapAllowance: parseInt(mainPb, 10) >= rect.height,
      };
    });
    stickyBarResults[vp.name] = stickyState;
  }
  auditReport.stickyBarAudit = stickyBarResults;

  // Audit each page and each section
  for (const r of ROUTES) {
    console.log(`\n========================================`);
    console.log(`Auditing Route: ${r.name} (${r.path})`);
    console.log(`========================================`);

    auditReport.routeResults[r.path] = {
      name: r.name,
      path: r.path,
      viewports: {}
    };

    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      try {
        await page.goto(`${BASE_URL}${r.path}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
      } catch (e) {
        console.error(`Timeout navigating to ${r.path} on ${vp.name}, proceeding with load`);
      }
      await page.waitForTimeout(700);

      // Extract deep section data
      const pageEvaluation = await page.evaluate((vpInfo) => {
        const clientW = document.documentElement.clientWidth;
        const scrollW = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
        const hasDocOverflow = scrollW > clientW + 1;

        // Scan all overflowing elements across entire page
        const docOffenders = [];
        const allElements = document.querySelectorAll('*');
        for (const el of allElements) {
          const rect = el.getBoundingClientRect();
          if (rect.right > clientW + 1.5 || rect.left < -1.5) {
            const tag = el.tagName.toLowerCase();
            const id = el.id ? '#' + el.id : '';
            const cls = (el.className && typeof el.className === 'string') ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : '';
            const textPreview = (el.textContent || '').slice(0, 30).trim();
            docOffenders.push({
              tag,
              selector: `${tag}${id}${cls}`,
              textPreview,
              right: Math.round(rect.right),
              left: Math.round(rect.left),
              clientW,
              diff: Math.round(rect.right - clientW),
            });
            if (docOffenders.length >= 10) break;
          }
        }

        // Scan sections
        const rawSections = Array.from(document.querySelectorAll('section, main > div, [data-section]'));
        // Filter out tiny nested wrappers to get meaningful visual sections
        const sections = rawSections
          .filter(s => {
            const rect = s.getBoundingClientRect();
            return rect.height > 80 && (s.tagName.toLowerCase() === 'section' || s.parentElement?.tagName.toLowerCase() === 'main');
          })
          .map((s, index) => {
            const rect = s.getBoundingClientRect();
            const heading = s.querySelector('h1, h2, h3, h4');
            const headingText = heading ? heading.textContent.trim().replace(/\s+/g, ' ') : '';
            const headingTag = heading ? heading.tagName.toLowerCase() : '';
            
            // Check grid / flex children layout
            const gridOrFlex = s.querySelector('.grid, .flex, [class*="grid-cols"]');
            let layoutType = 'unknown';
            let columnCount = 1;
            if (gridOrFlex) {
              const comp = window.getComputedStyle(gridOrFlex);
              if (comp.display === 'grid') {
                layoutType = 'grid';
                const cols = comp.gridTemplateColumns.split(' ').length;
                columnCount = cols;
              } else if (comp.display === 'flex') {
                layoutType = 'flex';
                columnCount = comp.flexWrap === 'wrap' ? 'wrap' : 'nowrap';
              }
            }

            // Cards in this section
            const cards = Array.from(s.querySelectorAll('.rounded-2xl, .rounded-3xl, .rounded-xl, [class*="card"], article'));
            const cardCount = cards.length;
            const firstCardWidth = cards[0] ? Math.round(cards[0].getBoundingClientRect().width) : 0;
            const firstCardHeight = cards[0] ? Math.round(cards[0].getBoundingClientRect().height) : 0;

            // Section overflow check
            const sScrollW = s.scrollWidth;
            const sClientW = s.clientWidth;
            const hasSectionOverflow = sScrollW > sClientW + 1;

            // Overflowing children inside section
            const sectionOffenders = [];
            const secChildren = s.querySelectorAll('*');
            for (const c of secChildren) {
              const cRect = c.getBoundingClientRect();
              if (cRect.right > clientW + 1.5 || cRect.left < -1.5) {
                const tag = c.tagName.toLowerCase();
                const cls = (c.className && typeof c.className === 'string') ? '.' + c.className.trim().split(/\s+/).slice(0, 3).join('.') : '';
                sectionOffenders.push(`${tag}${cls} (R:${Math.round(cRect.right)} > W:${clientW})`);
                if (sectionOffenders.length >= 3) break;
              }
            }

            // Small tap targets inside section (interactive elements < 44x44px on mobile)
            const smallTapTargets = [];
            if (vpInfo.category === 'mobile') {
              const interactives = s.querySelectorAll('button, a, input, select, textarea');
              for (const btn of interactives) {
                const bRect = btn.getBoundingClientRect();
                const bStyle = window.getComputedStyle(btn);
                if (bStyle.display !== 'none' && bStyle.visibility !== 'hidden' && bRect.width > 0) {
                  if (bRect.width < 40 || bRect.height < 40) {
                    const txt = (btn.textContent || btn.getAttribute('aria-label') || '').slice(0, 20).trim();
                    smallTapTargets.push(`${btn.tagName.toLowerCase()}[${txt}] (${Math.round(bRect.width)}x${Math.round(bRect.height)}px)`);
                    if (smallTapTargets.length >= 4) break;
                  }
                }
              }
            }

            return {
              index: index + 1,
              heading: headingText || `Section #${index + 1}`,
              headingTag,
              height: Math.round(rect.height),
              layoutType,
              columnCount,
              cardCount,
              firstCardWidth,
              firstCardHeight,
              hasOverflow: hasSectionOverflow || sectionOffenders.length > 0,
              sectionOffenders,
              smallTapTargets,
            };
          });

        return {
          clientW,
          scrollW,
          hasDocOverflow,
          docOffenders,
          sectionsCount: sections.length,
          sections,
        };
      }, { category: vp.category, width: vp.width });

      if (pageEvaluation.hasDocOverflow) {
        auditReport.summary.overflowIncidents++;
      }

      auditReport.routeResults[r.path].viewports[vp.name] = {
        viewport: vp,
        ...pageEvaluation,
      };

      console.log(`  [${vp.name}] ${pageEvaluation.hasDocOverflow ? '❌ OVERFLOW' : '✅ CLEAN'} | ClientW: ${pageEvaluation.clientW}px, ScrollW: ${pageEvaluation.scrollW}px | Sections: ${pageEvaluation.sectionsCount}`);
      if (pageEvaluation.hasDocOverflow) {
        console.log(`    ⚠️ Offenders: ${pageEvaluation.docOffenders.map(o => `${o.selector} (+${o.diff}px)`).join(', ')}`);
      }
    }
  }

  // Save full JSON report
  fs.writeFileSync('scripts/audit_report_full.json', JSON.stringify(auditReport, null, 2));
  console.log('\n✅ Audit completed! Full raw report written to scripts/audit_report_full.json');

  await browser.close();
}

runAudit().catch(err => {
  console.error('Audit failed with error:', err);
  process.exit(1);
});
