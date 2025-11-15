const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 375, height: 812 }, // iPhone X size
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15'
  });
  
  const page = await context.newPage();
  await page.goto('http://207.180.204.60:3004', { waitUntil: 'networkidle' });
  
  // Scroll to CTA section
  await page.evaluate(() => {
    document.querySelector('#cta-section').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  
  await page.waitForTimeout(2000);
  
  // Take full page screenshot
  await page.screenshot({ path: '/tmp/mobile-view.png', fullPage: true });
  
  console.log('Mobile screenshot saved to /tmp/mobile-view.png');
  
  await browser.close();
})();
