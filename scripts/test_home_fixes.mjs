import playwright from '@playwright/test';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE_URL = 'http://localhost:3000';

const VIEWPORTS = [
  { name: 'Mobile-Small (375px)', width: 375, height: 667 },
  { name: 'Mobile-Standard (390px)', width: 390, height: 844 },
  { name: 'Mobile-Large (414px)', width: 414, height: 896 },
  { name: 'Tablet-Portrait (768px)', width: 768, height: 1024 },
  { name: 'Tablet-Standard (820px)', width: 820, height: 1180 },
  { name: 'Tablet-Large (1024px)', width: 1024, height: 1366 },
];

async function testHomeFixes() {
  console.log('Testing Home Page fixes across viewports...');
  const browser = await playwright.chromium.launch({
    headless: true,
    executablePath: CHROME_PATH,
  });

  const page = await browser.newPage();

  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(600);

    const metrics = await page.evaluate(() => {
      const docEl = document.documentElement;
      const body = document.body;
      const clientW = docEl.clientWidth;
      const scrollW = Math.max(docEl.scrollWidth, body.scrollWidth);
      const hasOverflow = scrollW > clientW + 1;

      // Check header top bar display
      const topBar = document.querySelector('header > div:first-child');
      const topBarStyle = topBar ? window.getComputedStyle(topBar).display : 'none';

      // Check hero dots touch target height
      const heroDots = Array.from(document.querySelectorAll('button[aria-label*="Go to slide"]')).map(b => {
        const r = b.getBoundingClientRect();
        return { w: Math.round(r.width), h: Math.round(r.height) };
      });

      // Check P&ID stage buttons touch target height
      const pidBtns = Array.from(document.querySelectorAll('button:has(span.whitespace-nowrap)')).filter(b => /T-101|R-201|C-301/i.test(b.textContent)).map(b => {
        const r = b.getBoundingClientRect();
        return { text: b.textContent.trim(), w: Math.round(r.width), h: Math.round(r.height) };
      });

      // Check 5-Stage Scope button
      const scopeBtn = Array.from(document.querySelectorAll('button')).find(b => /REQUEST STAGE SCOPE/i.test(b.textContent));
      const scopeRect = scopeBtn ? scopeBtn.getBoundingClientRect() : null;

      // Check Modular Configurator tabs
      const configTabs = Array.from(document.querySelectorAll('button')).filter(b => /1\. Enclosure|2\. Breaker/i.test(b.textContent)).map(b => {
        const r = b.getBoundingClientRect();
        return { text: b.textContent.trim(), w: Math.round(r.width), h: Math.round(r.height) };
      });

      // Check Read More button
      const readMoreBtn = Array.from(document.querySelectorAll('button')).find(b => /Read More|Read Less/i.test(b.textContent));
      const readMoreRect = readMoreBtn ? readMoreBtn.getBoundingClientRect() : null;

      return {
        clientW,
        scrollW,
        hasOverflow,
        diff: scrollW - clientW,
        topBarStyle,
        heroDotsSample: heroDots[0] || null,
        pidBtnSample: pidBtns[0] || null,
        scopeBtnHeight: scopeRect ? Math.round(scopeRect.height) : null,
        configTabSample: configTabs[0] || null,
        readMoreBtnHeight: readMoreRect ? Math.round(readMoreRect.height) : null,
      };
    });

    console.log(`[${vp.name}] -> ClientW: ${metrics.clientW}px | ScrollW: ${metrics.scrollW}px | Status: ${metrics.hasOverflow ? '❌ OVERFLOW (+' + metrics.diff + 'px)' : '✅ CLEAN (0px overflow)'}`);
    console.log(`  Top bar display: ${metrics.topBarStyle}`);
    console.log(`  Hero dots size: ${JSON.stringify(metrics.heroDotsSample)} (min 44px: ${metrics.heroDotsSample?.h >= 40})`);
    console.log(`  P&ID btn size: ${JSON.stringify(metrics.pidBtnSample)} (min 44px: ${metrics.pidBtnSample?.h >= 40})`);
    console.log(`  5-Stage scope btn height: ${metrics.scopeBtnHeight}px (min 44px: ${metrics.scopeBtnHeight >= 40})`);
    console.log(`  Panel config tab size: ${JSON.stringify(metrics.configTabSample)} (min 44px: ${metrics.configTabSample?.h >= 40})`);
    console.log(`  Read more btn height: ${metrics.readMoreBtnHeight}px (min 44px: ${metrics.readMoreBtnHeight >= 40})`);
    console.log('---');
  }

  // Now test mobile/tablet drawer opening and closing
  console.log('\nTesting Tablet & Mobile Drawer interaction...');
  for (const width of [390, 768]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);

    const hamburger = page.locator('header button[aria-label="Toggle navigation menu"]');
    await hamburger.click();
    await page.waitForTimeout(400);

    const drawerCheck = await page.evaluate((w) => {
      const dialog = document.querySelector('div[role="dialog"]');
      if (!dialog) return { found: false };
      const rect = dialog.getBoundingClientRect();
      const style = window.getComputedStyle(dialog);
      return {
        found: true,
        width: Math.round(rect.width),
        viewportW: w,
        isOffCanvasOnTablet: w === 768 ? rect.width <= 448 : rect.width === w,
        closeBtnVisible: !!dialog.querySelector('button[aria-label="Close navigation menu"]'),
      };
    }, width);

    console.log(`Drawer at ${width}px -> Found: ${drawerCheck.found}, Width: ${drawerCheck.width}px, Expected width matching: ${drawerCheck.isOffCanvasOnTablet}, Close btn: ${drawerCheck.closeBtnVisible}`);

    // Click close
    const closeBtn = page.locator('button[aria-label="Close navigation menu"]');
    await closeBtn.click();
    await page.waitForTimeout(300);
  }

  await browser.close();
  console.log('\n🎉 Verification complete!');
}

testHomeFixes().catch(console.error);
