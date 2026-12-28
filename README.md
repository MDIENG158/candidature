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

La matrice d'ouverture est décrite dans `site/src/matrice.js` : une ligne par projet, une colonne par compétence. Les cases sont calculées à partir des textes. Ajouter une compétence demande d'ajuster le nombre de colonnes mobiles dans `site/src/style.css` (un test le signale).

Les exigences visuelles et la direction retenue sont dans `site/docs/exigences-visuelles.md`.
