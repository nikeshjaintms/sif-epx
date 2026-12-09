import playwright from '@playwright/test';

async function run() {
  const browser = await playwright.chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage();
  
  // Test at 328px
  await page.setViewportSize({ width: 328, height: 844 });
  await page.goto('http://localhost:3000/services/epcm', { waitUntil: 'networkidle' });
  
  const matrix = page.locator('div.grid.grid-cols-2.md\\:grid-cols-4');
  await matrix.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, -60));
  await page.waitForTimeout(600);
  
  await page.screenshot({ path: 'scripts/epcm_after_328.png' });
  
  // Test at 320px
  await page.setViewportSize({ width: 320, height: 844 });
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'scripts/epcm_after_320.png' });
  
  // Test at 1280px
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForTimeout(300);
  await matrix.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, -80));
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'scripts/epcm_after_1280.png' });

  await browser.close();
  console.log('EPCM screenshots captured!');
}

run().catch(console.error);
