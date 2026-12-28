/* Copie dist/ à la racine du dépôt, que GitHub Pages sert telle quelle. */
import { cpSync, rmSync } from 'node:fs';
rmSync('../assets', { recursive: true, force: true });
cpSync('dist', '..', { recursive: true });
console.log('Site copié à la racine. Il reste à valider et pousser avec git.');
