import playwright from '@playwright/test';

async function main() {
  const browser = await playwright.chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage();
  console.log('1. Navigating...');
  await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });
  console.log('2. Loaded. Title:', await page.title());
  
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(500);

  const hamburger = page.locator('button[aria-label="Toggle navigation menu"]');
  console.log('3. Hamburger visible:', await hamburger.isVisible());
  if (await hamburger.isVisible()) {
    console.log('4. Clicking hamburger...');
    await hamburger.click();
    console.log('5. Clicked! Waiting 500ms...');
    await page.waitForTimeout(500);
    const drawerOpen = await page.evaluate(() => {
      return !!document.querySelector('[data-headlessui-state*="open"], nav.fixed, aside.fixed, div.fixed.inset-0, button[aria-label="Toggle navigation menu"] svg.lucide-x');
    });
    console.log('6. Drawer open state:', drawerOpen);
  }
  await browser.close();
  console.log('7. Done!');
}

main().catch(console.error);
