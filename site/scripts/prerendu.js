/* Écrit le contenu de la page dans dist/index.html : lisible sans JavaScript et par les moteurs de recherche. */
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
const { rendre } = await import('../.ssr/entree-serveur.js');
const page = readFileSync('dist/index.html', 'utf8');
if (!page.includes('<!--app-->')) throw new Error('Repère <!--app--> absent de dist/index.html');
/* Le rendu serveur écrit les images en /assets/ : en relatif, elles marchent aussi sous /candidature/ (GitHub Pages). */
const html = page.replace('<!--app-->', () => rendre().replaceAll('"/assets/', '"./assets/'));
if (/(src|srcset|href)="\/(?!\/)/i.test(html)) throw new Error('Chemin absolu dans dist/index.html : il casserait sur GitHub Pages');
writeFileSync('dist/index.html', html);
rmSync('.ssr', { recursive: true });
