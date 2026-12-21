// Régénère le CV en PDF : node cv/generer.js (depuis la racine du dépôt)
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.resolve(__dirname, 'cv.html'), { waitUntil: 'networkidle' });
  await p.pdf({ path: path.resolve(__dirname, '..', 'cv_mohamed_dieng_2027.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  await p.setViewportSize({ width: 794, height: 1123 });
  if (process.argv[2]) await p.screenshot({ path: process.argv[2], fullPage: true });
  const h = await p.evaluate(() => document.querySelector('.page').scrollHeight);
  console.log('hauteur page px', h, '(A4 = 1123)');
  await b.close();
})();
