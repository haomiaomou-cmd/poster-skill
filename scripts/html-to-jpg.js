/**
 * html-to-jpg.js
 * Convert an HTML file to a high-resolution JPG image using Puppeteer + Chrome.
 *
 * Usage:
 *   node html-to-jpg.js <html-path> <output-path> [scale-factor] [width] [height]
 *
 * Parameters:
 *   html-path    - Absolute path to the HTML file (required)
 *   output-path  - Absolute path for the output JPG (required)
 *   scale-factor - Device scale factor for high-DPI rendering (default: 3)
 *   width        - Viewport width in px (default: 595, A4 at 72dpi)
 *   height       - Viewport height in px (default: 842, A4 at 72dpi)
 *
 * Prerequisites:
 *   - Puppeteer installed at C:\Users\aasus\.workbuddy\binaries\node\workspace\node_modules\puppeteer
 *   - Chrome at C:\Program Files\Google\Chrome\Application\chrome.exe
 *     (or Edge at C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe)
 *
 * Example:
 *   NODE_PATH="C:/Users/aasus/.workbuddy/binaries/node/workspace/node_modules" \
 *     node html-to-jpg.js "C:/path/to/poster.html" "C:/path/to/poster.jpg" 3 595 842
 */

const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

// Parse command-line arguments
const htmlPath = process.argv[2];
const outputPath = process.argv[3];
const scaleFactor = parseInt(process.argv[4]) || 3;
const width = parseInt(process.argv[5]) || 595;
const height = parseInt(process.argv[6]) || 842;

if (!htmlPath || !outputPath) {
  console.error('Usage: node html-to-jpg.js <html-path> <output-path> [scale-factor] [width] [height]');
  process.exit(1);
}

// Detect available browser
let executablePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
if (!fs.existsSync(executablePath)) {
  executablePath = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
  if (!fs.existsSync(executablePath)) {
    console.error('Neither Chrome nor Edge found. Install Chrome or Edge first.');
    process.exit(1);
  }
}

(async () => {
  const absHtmlPath = path.resolve(htmlPath);
  const absOutputPath = path.resolve(outputPath);

  if (!fs.existsSync(absHtmlPath)) {
    console.error('HTML file not found: ' + absHtmlPath);
    process.exit(1);
  }

  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    executablePath: executablePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();

  await page.setViewport({
    width: width,
    height: height,
    deviceScaleFactor: scaleFactor
  });

  const fileUrl = 'file:///' + absHtmlPath.replace(/\\/g, '/');
  console.log('Loading: ' + fileUrl);

  await page.goto(fileUrl, {
    waitUntil: 'networkidle0',
    timeout: 30000
  });

  // Wait for web fonts to fully load
  await page.evaluate(() => document.fonts.ready);
  await new Promise(r => setTimeout(r, 2000));

  console.log('Capturing screenshot...');
  await page.screenshot({
    path: absOutputPath,
    type: 'jpeg',
    quality: 100,
    clip: {
      x: 0,
      y: 0,
      width: width,
      height: height
    }
  });

  await browser.close();

  const stats = fs.statSync(absOutputPath);
  console.log('JPG saved: ' + absOutputPath);
  console.log('File size: ' + (stats.size / 1024).toFixed(1) + ' KB');
  console.log('Resolution: ' + (width * scaleFactor) + ' x ' + (height * scaleFactor) + ' px');
})();
