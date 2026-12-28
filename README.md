# Portfolio de Mohamed DIENG

Page statique publiée avec GitHub Pages : stage de fin d'études à partir de février 2027, puis CDI après le diplôme.

- `site/` : le code source, en React et Tailwind CSS. Les textes sont tous dans `site/src/contenu.js`.
- `index.html`, `assets/`, `partage.png` : la page construite, servie telle quelle par GitHub Pages. Ne pas modifier à la main.
- `cv_mohamed_dieng_2027.pdf` : CV téléchargeable.
- `cv/cv.html` : source du CV. Pour régénérer le PDF : `node cv/generer.js` (nécessite Playwright).
- `favicon.svg` : icône d'onglet (source dans `site/public/`).

Mesure d'audience : GoatCounter, sans cookie.

## Modifier le site

```bash
cd site
npm install
npm run dev        # aperçu en direct
npm run publier    # tests, construction, puis copie à la racine du dépôt
```

La page est pré-rendue en HTML : elle se lit sans JavaScript. La recherche (BM25) tourne dans le navigateur. Un test vérifie que chaque compétence cliquable est montrée par un passage de la page.

L'ouverture est une scène 3D (`site/src/scene.js`, avec three.js), chargée après le texte par `site/src/Scene.jsx`. Une image fixe la remplace sans WebGL, sans JavaScript ou en mouvement réduit. Si la scène change, régénérer ces images avec `site/scripts/image-scene.js` (nécessite Playwright), puis relancer `npm run publier`. Les résultats annoncés sous l'ouverture sont dans `site/src/realisations.js`.

Les exigences visuelles et la direction retenue sont dans `site/docs/exigences-visuelles.md`.
