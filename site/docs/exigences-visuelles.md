# Exigences visuelles du portfolio

Recherche faite le 28 décembre 2026. Le réseau de la session bloquait la plupart des sites (NN/g, W3C, WebAIM, web.dev, MDN, Awwwards, Datawrapper, The Pudding, giorgialupi.com). Deux niveaux de preuve sont donc distingués :

- **Lu** : le texte de la source a été ouvert et lu sur les passages utiles, pas toujours en entier, dans le dépôt GitHub officiel de son éditeur.
- **Extrait** : seulement vu dans un résumé de recherche web, page non ouverte. À confirmer avant de citer.

## Exigences

| # | Exigence | Source | Niveau | Vérification sur ce site | État |
|---|---|---|---|---|---|
| 1 | Texte contrasté à 4,5:1 au moins (3:1 pour les grands textes) | [WCAG 2.2, 1.4.3](https://github.com/w3c/wcag/blob/main/guidelines/sc/20/contrast-minimum.html) | Lu | axe-core, et mesure sur les pixels des captures | Tenu : au moins 5,5:1 sur la scène (image fixe et 8 instants, 4 largeurs) ; 7,5 pour le gris sur blanc |
| 2 | Éléments graphiques nécessaires à 3:1 au moins | [WCAG 2.2, 1.4.11](https://github.com/w3c/wcag/blob/main/guidelines/sc/21/non-text-contrast.html) | Lu | Calcul des couples | Tenu : barres et feuilles d'ambre sur fond sombre, au-dessus de 7:1 |
| 3 | La couleur n'est jamais seule à porter une information | [WCAG 2.2, 1.4.1](https://github.com/w3c/wcag/blob/main/guidelines/sc/20/use-of-color.html) | Lu | Regarder la page en gris | Tenu : feuille pleine, cernée, tiretée ou trait selon la nature du travail |
| 4 | Contenu lisible à 320 px sans défilement horizontal | [WCAG 2.2, 1.4.10](https://github.com/w3c/wcag/blob/main/guidelines/sc/21/reflow.html) | Lu | Débordement mesuré de 320 à 1440 px, détails ouverts | Tenu : 0 px |
| 5 | Cibles de 24 × 24 px au moins, sauf commande équivalente sur la page | [WCAG 2.2, 2.5.8](https://github.com/w3c/wcag/blob/main/guidelines/sc/22/target-size-minimum.html) | Lu | axe-core | Tenu |
| 6 | L'élément qui a le focus n'est pas caché | [WCAG 2.2, 2.4.11](https://github.com/w3c/wcag/blob/main/guidelines/sc/22/focus-not-obscured-minimum.html) | Lu | Suivre un lien de preuve au clavier | Tenu : le passage s'affiche au centre et reçoit le focus |
| 7 | Mouvement supprimé si l'utilisateur le demande | [MDN, prefers-reduced-motion](https://github.com/mdn/content/blob/main/files/en-us/web/css/reference/at-rules/%40media/prefers-reduced-motion/index.md) | Lu | Navigateur réglé sur mouvement réduit | Tenu : la 3D n'est pas téléchargée, l'image fixe la remplace |
| 8 | LCP jusqu'à 2,5 s et CLS jusqu'à 0,1 | [web-vitals, Google Chrome](https://github.com/GoogleChrome/web-vitals/blob/main/README.md) | Lu | Mesure dans Chromium | Tenu en local seulement : LCP sous 0,2 s, CLS 0,000. Non mesuré sur le réseau réel |
| 9 | Choisir la forme selon la relation à montrer (grandeur, flux, position) | [Visual Vocabulary, Financial Times](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md) | Lu | Relire chaque figure | Tenu : quantités en piles, durées en barres. La scène d'ouverture est une image, pas un graphique |
| 10 | La surface d'encre est proportionnelle à la valeur, les barres partent de zéro | [C. Wilke, Proportional ink](https://github.com/clauswilke/dataviz/blob/master/proportional_ink.Rmd) | Lu | 1 428 petites feuilles pour 1 428 fichiers ; 380 feuilles dans la scène complète (un test le vérifie) ; barre de 9/62 | Tenu. « Plus de 20 » et « Plus de 60 » sont dessinés à 20 et 60, avec la mention écrite. Sur mobile, ou si le rendu est lent, la scène descend à 191 feuilles |
| 11 | Retirer l'encre inutile sans rendre les repères invisibles | [C. Wilke, Balance the data and the context](https://github.com/clauswilke/dataviz/blob/master/balance_data_context.Rmd) (discute Tufte) | Lu | Regarder les captures | Tenu : ni axe ni cadre inutile |
| 12 | La couleur d'accent n'agit que si le reste est éteint | [C. Wilke, Color basics](https://github.com/clauswilke/dataviz/blob/master/color_basics.Rmd) | Lu | Relever les usages de l'ambre | Tenu : l'ambre désigne ce qui a été trouvé ou livré, et l'action principale |
| 13 | Une figure simple se lit vite mais s'oublie ; une figure singulière se retient. Montrer d'abord une version digeste | [C. Wilke, Telling a story](https://github.com/clauswilke/dataviz/blob/master/telling_a_story.Rmd) | Lu | Comprendre l'ouverture sans mode d'emploi | Jugement à confirmer avec de vrais recruteurs |
| 14 | Peu de couleurs, chacune avec un seul sens, et valeurs accessibles en texte | [USWDS, Data visualizations](https://github.com/uswds/uswds-site/blob/main/_components/data-visualizations/data-visualizations.md) | Lu | Lire la page sans style | Tenu : les valeurs sont écrites à côté des figures |
| 15 | Animer seulement pour expliquer ; animations interrompues par l'action ; focus visible ; vrais liens | [Web Interface Guidelines, Vercel](https://github.com/vercel-labs/web-interface-guidelines/blob/main/README.md) | Lu | Clavier et observation | Tenu, avec un bouton de pause pour la scène. L'animation d'ouverture crée une ambiance plus qu'elle n'explique : écart assumé |
| 16 | L'essentiel dans le premier écran : 57 % du temps de lecture s'y passe | [NN/g, Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention/) | Extrait | Position du bouton e-mail | Tenu : dans le premier écran sur ordinateur et mobile |
| 17 | Un recruteur trie un CV en 7,4 s en moyenne (30 recruteurs, 2018) ; titres clairs, peu d'encombrement | [HR Dive, étude Ladders](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-7-seconds/541582/) | Extrait | Nom, objectif, dates et résultats visibles sans action | Tenu à l'écran, non testé avec des recruteurs. L'étude porte sur des CV, pas sur des sites |
| 18 | Note d'excellence : design 40 %, utilisabilité 30 %, créativité 20 %, contenu 10 % | [Awwwards, évaluation](https://www.awwwards.com/about-evaluation/) | Extrait | Regard extérieur | Non vérifié |
| 19 | Approprié, efficace, original, beau | [Information is Beautiful Awards, 2014](https://informationisbeautifulawards.com/awards/2014) | Extrait | Regard extérieur | Non vérifié |
| 20 | Accepter la complexité, dépasser les formes standard, donner le contexte, dire l'imperfection | [Data Humanism, G. Lupi](https://giorgialupi.com/data-humanism-my-manifesto-for-a-new-data-wold), via [arXiv 2509.00440](https://arxiv.org/abs/2509.00440v1) | Extrait | Limites écrites sur la page | Tenu : tests manquants et limites restent visibles |

## Directions écartées

1. Nuage de points sur fond vert, refusé : trop géomatique.
2. Flux multicolore sur bleu, refusé : couleurs vues partout.
3. Matrice ordonnable sur jaune, refusée sans explication.
4. Trois maquettes non choisies : l'entretien (clair), brut puis net (typographique), sur le bureau (illustré).

## Direction retenue : « La bonne page »

380 feuilles dans la pénombre, une seule éclairée : c'est ce que fait l'assistant documentaire du client, et ce qu'un recruteur attend d'un portfolio. L'idée continue plus bas. Dans les expériences, « après » est surligné comme un passage trouvé. Dans les compétences, la recherche fait apparaître une feuille éclairée avec les mots surlignés.

- **Palette** : nuit `#1c0609`, vin `#3a0d14`, encre `#2a0a0e`, ambre `#ffb469`, blanc, rose pâle `#f6e6e9`, gris rosé `#73494f`. Ni bleu ni vert. Les sections de lecture sont blanches, pas crème.
- **Typographie** : Gloock pour les titres, Figtree pour le texte.
- **Rythme** : ouverture sombre, quatre autres résultats juste dessous, expériences sur blanc, compétences sur vin, projets sur blanc, en cours sur rose, formation sur blanc, contact sur nuit.
- **Scène 3D** : chargée après le texte et ses polices. Elle s'arrête hors écran, onglet caché ou sur demande. Densité plafonnée à 1,75 (1,5 sur mobile). Si les images arrivent lentement, elle perd ses ombres, puis des feuilles, puis se fige. Sans WebGL, sans JavaScript, en mouvement réduit, en économie de données ou si le contexte est perdu, une image fixe de la même scène reste en place.
