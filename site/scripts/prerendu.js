/* Écrit le contenu de la page dans dist/index.html : lisible sans JavaScript et par les moteurs de recherche. */
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
const { rendre } = await import('../.ssr/entree-serveur.js');
const page = readFileSync('dist/index.html', 'utf8');
if (!page.includes('<!--app-->')) throw new Error('Repère <!--app--> absent de dist/index.html');
writeFileSync('dist/index.html', page.replace('<!--app-->', () => rendre()));
rmSync('.ssr', { recursive: true });
