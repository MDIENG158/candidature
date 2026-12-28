# Exigences visuelles du portfolio

Recherche faite le 28 décembre 2026. Le réseau de la session bloquait la plupart des sites (NN/g, W3C, WebAIM, web.dev, MDN, Awwwards, Datawrapper, The Pudding, giorgialupi.com). Deux niveaux de preuve sont donc distingués :

- **Lu** : le texte de la source a été ouvert et lu sur les passages utiles, pas toujours en entier, dans le dépôt GitHub officiel de son éditeur.
- **Extrait** : seulement vu dans un résumé de recherche web, page non ouverte. À confirmer avant de citer.

## Exigences

| # | Exigence | Source | Niveau | Vérification sur ce site | État |
|---|---|---|---|---|---|
| 1 | Texte contrasté à 4,5:1 au moins (3:1 pour les grands textes) | [WCAG 2.2, 1.4.3](https://github.com/w3c/wcag/blob/main/guidelines/sc/20/contrast-minimum.html) | Lu | axe-core et calcul des couples de couleurs | Tenu : lie-de-vin sur safran 9,9 ; gris sur blanc 7,3 ; gris sur fond pâle 6,4 |
| 2 | Éléments graphiques nécessaires à 3:1 au moins | [WCAG 2.2, 1.4.11](https://github.com/w3c/wcag/blob/main/guidelines/sc/21/non-text-contrast.html) | Lu | Calcul des couples | Tenu pour les cases (rouge sur safran 3,4). La barre « Avant 62 s » est pâle, sa valeur est écrite dessus |
| 3 | La couleur n'est jamais seule à porter une information | [WCAG 2.2, 1.4.1](https://github.com/w3c/wcag/blob/main/guidelines/sc/20/use-of-color.html) | Lu | Lire la matrice en gris | Partiel. Matrice : stage en gras, projet en maigre, projet en cours en case vide ; nature écrite après sélection. Dans la liste des compétences, stage et projet ne diffèrent que par la teinte et la clarté, mais la recherche nomme la source |
| 4 | Contenu lisible à 320 px sans défilement horizontal | [WCAG 2.2, 1.4.10](https://github.com/w3c/wcag/blob/main/guidelines/sc/21/reflow.html) | Lu | Débordement mesuré de 320 à 1440 px, détails ouverts | Tenu : 0 px |
| 5 | Cibles de 24 × 24 px au moins, sauf commande équivalente sur la page | [WCAG 2.2, 2.5.8](https://github.com/w3c/wcag/blob/main/guidelines/sc/22/target-size-minimum.html) | Lu | axe-core | Tenu par exception : les noms de colonnes font environ 22 px de large, la liste « Ranger par » offre la même action en 44 px |
| 6 | L'élément qui a le focus n'est pas caché | [WCAG 2.2, 2.4.11](https://github.com/w3c/wcag/blob/main/guidelines/sc/22/focus-not-obscured-minimum.html) | Lu | Choisir une ligne au clavier, suivre un lien de preuve | Tenu : le focus suit la ligne déplacée, la preuve s'affiche au centre |
| 7 | Mouvement supprimé si l'utilisateur le demande | [MDN, prefers-reduced-motion](https://github.com/mdn/content/blob/main/files/en-us/web/css/reference/at-rules/%40media/prefers-reduced-motion/index.md) | Lu | Navigateur réglé sur mouvement réduit | Tenu : aucune animation |
| 8 | LCP jusqu'à 2,5 s et CLS jusqu'à 0,1 | [web-vitals, Google Chrome](https://github.com/GoogleChrome/web-vitals/blob/main/README.md) | Lu | Mesure dans Chromium | Tenu en local seulement : LCP sous 0,2 s, CLS 0,000. Non mesuré sur le réseau réel |
| 9 | Choisir la forme selon la relation à montrer (grandeur, flux, position) | [Visual Vocabulary, Financial Times](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md) | Lu | Relire chaque figure | Tenu : présence ou absence en matrice, quantités en piles, durées en barres. Ni flux ni carte |
| 10 | La surface d'encre est proportionnelle à la valeur, les barres partent de zéro | [C. Wilke, Proportional ink](https://github.com/clauswilke/dataviz/blob/master/proportional_ink.Rmd) | Lu | 1 428 carrés pour 1 428 fichiers ; 9/62 de la largeur | Tenu. « Plus de 20 » et « Plus de 60 » sont dessinés à 20 et 60, avec la mention écrite |
| 11 | Retirer l'encre inutile sans rendre les repères invisibles | [C. Wilke, Balance the data and the context](https://github.com/clauswilke/dataviz/blob/master/balance_data_context.Rmd) (discute Tufte) | Lu | Regarder les captures | Tenu : un filet par ligne, pas de cadre |
| 12 | La couleur d'accent n'agit que si le reste est éteint | [C. Wilke, Color basics](https://github.com/clauswilke/dataviz/blob/master/color_basics.Rmd) | Lu | Choisir une compétence | Tenu : les autres cases passent en safran foncé |
| 13 | Une figure simple se lit vite mais s'oublie ; une figure singulière se retient. Montrer d'abord une version digeste | [C. Wilke, Telling a story](https://github.com/clauswilke/dataviz/blob/master/telling_a_story.Rmd) | Lu | Comprendre l'ouverture sans mode d'emploi | Jugement à confirmer avec de vrais recruteurs |
| 14 | Peu de couleurs, chacune avec un seul sens, et valeurs accessibles en texte | [USWDS, Data visualizations](https://github.com/uswds/uswds-site/blob/main/_components/data-visualizations/data-visualizations.md) | Lu | Lire le tableau sans style | Tenu : la matrice est un vrai tableau HTML |
| 15 | Animer seulement pour expliquer ; animations interrompues par l'action ; focus visible ; vrais liens | [Web Interface Guidelines, Vercel](https://github.com/vercel-labs/web-interface-guidelines/blob/main/README.md) | Lu | Clavier et observation | Tenu : un seul mouvement d'ouverture, 1,3 s |
| 16 | L'essentiel dans le premier écran : 57 % du temps de lecture s'y passe | [NN/g, Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention/) | Extrait | Position du bouton e-mail | Tenu : bas du bouton à 236 px sur ordinateur, 451 px sur mobile |
| 17 | Un recruteur trie un CV en 7,4 s en moyenne (30 recruteurs, 2018) ; titres clairs, peu d'encombrement | [HR Dive, étude Ladders](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-7-seconds/541582/) | Extrait | Nom, objectif, dates et résultats visibles sans action | Tenu à l'écran, non testé avec des recruteurs. L'étude porte sur des CV, pas sur des sites |
| 18 | Note d'excellence : design 40 %, utilisabilité 30 %, créativité 20 %, contenu 10 % | [Awwwards, évaluation](https://www.awwwards.com/about-evaluation/) | Extrait | Regard extérieur | Non vérifié |
| 19 | Approprié, efficace, original, beau | [Information is Beautiful Awards, 2014](https://informationisbeautifulawards.com/awards/2014) | Extrait | Regard extérieur | Non vérifié |
| 20 | Accepter la complexité, dépasser les formes standard, donner le contexte, dire l'imperfection | [Data Humanism, G. Lupi](https://giorgialupi.com/data-humanism-my-manifesto-for-a-new-data-wold), via [arXiv 2509.00440](https://arxiv.org/abs/2509.00440v1) | Extrait | Limites écrites sur la page | Tenu : tests manquants et limites restent visibles |
| 21 | La matrice ordonnable de Jacques Bertin : déplacer lignes et colonnes pour faire apparaître une structure | [Survey of Reorderable Matrices, TU Graz](https://courses.isds.tugraz.at/ivis/surveys/ss2025/ivis-ss2025-g2-survey-reorderable-matrices.pdf) | Extrait | Comparer l'ordre brut et l'ordre rangé | Tenu |

## Trois directions étudiées

1. **62 secondes, 9 secondes.** Toute la page est coupée à 9/62 de sa largeur, le gain réel du calcul parallèle. Fort, mais une seule réalisation prendrait toute la place, et c'est la plus géomatique.
2. **Le nom en 1 888 unités.** Le nom écrit avec un carré par élément traité. Spectaculaire, mais il n'apprend rien au recruteur et rappelle le nuage de points refusé.
3. **La matrice ordonnable.** Retenue.

## Direction retenue : « ranger »

Le métier du client tient dans un geste : recevoir des données en désordre et les rendre utilisables. L'ouverture le montre. Quatorze projets croisent quarante-huit compétences ; les cases arrivent dans un ordre brut, puis se rangent. Ensuite, le recruteur choisit une compétence ou un projet et la matrice se réordonne autour, avec un lien vers la preuve.

Pourquoi elle est propre à ce client : aucune case n'est saisie à la main. Une case est pleine quand la recherche trouve la compétence, mot pour mot, dans un passage du projet. Elle indique une présence, pas un niveau ni une durée.

- **Palette** : safran `#ffc21f`, lie-de-vin `#430a26`, rouge `#cf1237` (projets personnels ou de cours, survol et focus), safran foncé `#eaa900`, rose très pâle `#f6edf1`, blanc. Ni bleu ni vert, même dans les gris, teintés de lie-de-vin. La palette par projet disparaît : la teinte dit la nature du travail, partout la même.
- **Typographie** : Anybody, dont les courbes presque carrées répondent aux cases, pour les titres ; Mona Sans pour le texte, resserrée dans la matrice.
- **Composition** : l'ouverture porte toute l'audace. Ensuite, les quatre quantités du stage sont empilées à la même échelle, les expériences opposent « avant » (pâle, étroit) et « après » (safran, large), et chaque compétence montre un carré par contexte.
- **Sur mobile** : chaque projet devient une bande de 48 cases sous son nom, et la compétence se choisit dans une liste.
