import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';

const pages = [
  { name: 'home', url: 'http://localhost:5174/' },
  { name: 'about', url: 'http://localhost:5174/about' },
  { name: 'services', url: 'http://localhost:5174/services' },
  { name: 'knowledge', url: 'http://localhost:5174/knowledge' },
  { name: 'contact', url: 'http://localhost:5174/contact' },
];

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Set a reasonable viewport size for a desktop website
  await page.setViewport({ width: 1440, height: 900 });

  for (const { name, url } of pages) {
    console.log(`Navigating to ${url}...`);
    try {
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
      const screenshotPath = path.join(process.cwd(), 'screen_shot_real_ui', `${name}.png`);
      // Take a full page screenshot
      await page.screenshot({ path: screenshotPath, fullPage: true });
      console.log(`Saved screenshot for ${name} at ${screenshotPath}`);
    } catch (err) {
      console.error(`Failed to capture ${name}:`, err.message);
    }
  }

  await browser.close();
  console.log('All screenshots completed.');
})();
