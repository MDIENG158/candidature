/* Régénère les images fixes de la scène : src/images/scene-ordi.webp et scene-mobile.webp.
   Nécessite Playwright. Servir dist/ d'abord, puis : node scripts/image-scene.js http://localhost:4173/ */
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const nav = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (const [nom, width, height] of [['ordi', 1920, 1080], ['mobile', 390, 844]]) {
  const p = await nav.newPage({ viewport: { width, height }, deviceScaleFactor: nom === 'mobile' ? 2 : 1 });
  await p.goto(process.argv[2]);
  await p.waitForFunction(() => document.querySelector('canvas').scene);
  const { taille, webp } = await p.evaluate(async () => {
    const toile = document.querySelector('canvas');
    toile.scene.suspendre(true);
    return { taille: [toile.width, toile.height], webp: toile.scene.photo(0.8) };
  });
  writeFileSync(new URL(`../src/images/scene-${nom}.webp`, import.meta.url), Buffer.from(webp.split(',')[1], 'base64'));
  console.log(nom, taille.join(' x '));
}
await nav.close();
