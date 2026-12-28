/* Tout le contenu du site. Modifier un texte ici suffit : la page et la recherche suivent. */

export const liens = {
  cv: './cv_mohamed_dieng_2027.pdf',
  linkedin: 'https://www.linkedin.com/in/mohamed-dieng-9a7aa5303',
  github: 'https://github.com/MDIENG158',
  /* adresse en deux morceaux, assemblée dans le navigateur pour éviter les robots */
  courriel: ['mouhameddieng416', 'gmail.com'],
};

export const experiences = [
  {
    id: 'rag',
    volume: { n: 380, texte: '380 documents interrogeables' },
    source: 'Assistant documentaire, stage',
    titre: "Un assistant qui répond sur 380 documents du Parc, sources à l'appui",
    avant: 'Les chargés de mission fouillaient à la main des dizaines de PDF pour retrouver une règle de la charte.',
    apres: "Ils posent leur question en langage naturel. L'assistant répond et affiche les passages qui le justifient.",
    details: [
      'RAG entièrement local : génération avec Ollama (llama3.2), aucun service cloud, aucune donnée qui sort du Parc.',
      'Embeddings sentence-transformers, index FAISS et ChromaDB, sélection des passages par MMR pour éviter les doublons.',
      "API FastAPI à trois routes : poser une question, ajouter un PDF, vérifier l'état du service.",
      "Testé à la main par l'équipe. La prochaine fois, j'écrirais d'abord des tests automatisés et un jeu de questions de référence pour mesurer la qualité des réponses.",
    ],
    outils: ['Python', 'FastAPI', 'sentence-transformers', 'FAISS', 'ChromaDB', 'Ollama'],
  },
  {
    id: 'insee',
    volume: { n: 60, texte: 'Plus de 60 fiches PDF' },
    source: 'Données INSEE, stage',
    titre: 'Plus de 60 fiches communales générées en moins de 3 minutes',
    avant: "Vingt ans de populations et de trajets domicile-travail pour 70 communes : à la main, ce n'était pas tenable.",
    apres: "Le pipeline interroge l'API Mélodi de l'INSEE, range tout dans PostgreSQL et produit une fiche PDF par commune.",
    details: [
      'Un nouveau jeu de données se déclare dans la configuration, sans écrire de code.',
      'Exécutable Windows et guide pour les collègues qui ne programment pas.',
      'Vues PostGIS des flux entrants et sortants, lisibles dans QGIS et GeoServer.',
    ],
    outils: ['Python', 'SDMX', 'PostgreSQL', 'PostGIS', 'matplotlib', 'PyInstaller'],
  },
  {
    id: 'migration',
    volume: { n: 20, texte: 'Plus de 20 bases migrées' },
    source: 'Migrations en production, stage',
    titre: 'PostgreSQL 9.6 vers 15 sur plus de 20 bases, en production',
    avant: "La base centrale et le serveur cartographique arrivaient en fin de support. Quatre parcs naturels régionaux d'Île-de-France en dépendaient.",
    apres: "Tout est à jour, avec moins d'une heure de coupure, planifiée un soir, et une procédure documentée pour la suite.",
    details: [
      'Migration avec pg_dump, pg_restore, FME et DBeaver.',
      'GeoServer passé de 2.20.1 à 2.27.0 sur Java 17.',
      "Deux fonctions PL/pgSQL réutilisables : traçabilité des modifications sur n'importe quelle table, et code INSEE renseigné par intersection spatiale.",
      'Authentification de la base durcie application par application.',
    ],
    outils: ['SQL', 'PostgreSQL', 'PostGIS', 'PL/pgSQL', 'GeoServer', 'FME'],
  },
  {
    id: 'lidar',
    volume: { n: 1428, texte: '1 428 fichiers traités' },
    source: 'Pipeline LiDAR, stage',
    titre: '280 Go de données brutes, traitées 6,9 fois plus vite',
    avant: "Le Parc possédait 1 428 fichiers LiDAR qu'aucun agent ne pouvait ouvrir : trop lourds, trop bruts.",
    apres: 'Un pipeline parallèle les transforme en modèles prêts à être utilisés. Les agents le relancent sans moi.',
    mesure: { legende: 'Temps de calcul par fichier, avant et après la parallélisation sur huit cœurs', unite: 's', valeurs: [['Avant', 62], ['Après', 9]] },
    details: [
      'Traitement parallèle sur huit cœurs : de 62 s à 9 s par dalle, soit un gain de ×6,9.',
      "Validation sur 12 dalles : 15 à 25 cm d'écart (RMSE) avec la BD ALTI 5 m de l'IGN.",
      'Triangulation pour le terrain nu, interpolation IDW sous forêt dense où la triangulation crée des pics.',
      'Interface Streamlit dans Docker, utilisable sans écrire de code.',
    ],
    outils: ['Python', 'PDAL', 'laspy', 'rasterio', 'rvt-py', 'GDAL', 'Streamlit', 'Docker'],
  },
];

export const autresMissions = {
  id: 'autres',
  source: 'Autres missions, stage',
  textes: [
    'Application web FastAPI de saisie des études et actions, déployée avec Nginx et systemd sur Linux.',
    'Widget de biodiversité en Vue.js intégré aux fiches de randonnée Geotrek du Parc.',
    "Mesure d'audience Matomo hébergée par le Parc sur l'Atlas de biodiversité, et correction d'un conflit de reverse proxy Apache qui vidait sa recherche.",
  ],
};

export const sousBois = {
  cadre: 'Projet personnel',
  id: 'sous-bois',
  source: 'Sous-bois, projet personnel',
  titre: 'Sous-bois, traitement et visualisation de données 3D',
  textes: [
    "Une application pour ouvrir le relief de l'IGN en 3D dans le navigateur, tracer une coupe et inventorier les arbres. C'est la réécriture personnelle de ma chaîne LiDAR, sans code ni donnée du Parc.",
    "Erreur du terrain mesurée par validation croisée : 3,0 cm (RMSE) sur un extrait réel d'un hectare et 276 547 points.",
    "Limite connue : l'inventaire des arbres n'a pas encore été comparé à un relevé de terrain.",
  ],
  outils: ['Python', 'FastAPI', 'JavaScript', 'WebGL 2', 'Docker', 'Git', 'GitHub Actions'],
  lien: 'https://github.com/MDIENG158/MDIENG',
};

export const projets = [
  {
    id: 'ia03',
    source: 'Ontologie et RAG, IA03',
    cadre: "Projet d'équipe à l'UTC, automne 2026",
    titre: 'Ontologie de veille sur le RAG',
    textes: [
      'Une ontologie OWL de 49 classes décrit des outils, des documents, des sources et leurs constats sur le RAG. Elle est peuplée par script puis interrogée en SPARQL.',
    ],
    details: [
      'Raisonneurs HermiT (cohérence) et Pellet (inférences), six règles SWRL : par exemple, une tendance est confirmée si au moins deux sources indépendantes la soutiennent.',
      '14 questions de compétence en SPARQL, avec la provenance de chaque constat (document, page, section).',
      "Cinq tests négatifs automatisés : une donnée qui contredit un axiome rend l'ontologie incohérente, et le raisonneur le détecte.",
      'Comparaison avec un RAG classique (recherche lexicale, dense et hybride) sur le même corpus.',
    ],
    outils: ['OWL', 'RDF', 'SPARQL', 'SWRL', 'Protégé', 'owlready2', 'rdflib', 'Python'],
  },
  {
    id: 'tx',
    source: 'Pipeline RAG mémoriel, recherche',
    cadre: 'Projet de recherche (TX), laboratoire Heudiasyc',
    titre: 'Pipeline RAG mémoriel',
    textes: ["Recherche sur la mémoire des agents fondés sur des LLM, au laboratoire Heudiasyc de l'UTC."],
    outils: ['RAG', 'agents LLM', 'Python'],
  },
  {
    id: 'ia04',
    source: 'Systèmes multi-agents, IA04',
    cadre: "Projet de cours à l'UTC",
    titre: "Tournoi d'agents autonomes",
    textes: ["Des agents qui communiquent entre eux, programmés en Go, et une stratégie d'apprentissage par renforcement (Q-learning) pour un tournoi."],
    outils: ['Go', 'systèmes multi-agents', 'Q-learning'],
  },
  {
    id: 'fraude',
    source: 'Détection de fraude, projet',
    cadre: 'Projet personnel',
    titre: 'Détection de fraude bancaire',
    textes: ['284 000 transactions très déséquilibrées, traitées avec XGBoost et SMOTE. AUC-ROC de 0,98 en validation croisée, modèle exposé par une API FastAPI.'],
    outils: ['XGBoost', 'imbalanced-learn', 'scikit-learn', 'FastAPI'],
  },
  {
    id: 'maintenance',
    source: 'Maintenance prédictive, projet',
    cadre: 'Projet personnel',
    titre: 'Maintenance prédictive',
    textes: ['Random Forest qui prédit les pannes de machines sur AI4I 2020, où seules 3,39 % des machines tombent en panne. AUC-ROC de 0,96, expériences suivies avec MLflow, API FastAPI dans Docker.'],
    outils: ['scikit-learn', 'pandas', 'MLflow', 'FastAPI', 'Docker'],
    lien: 'https://github.com/MDIENG158/predictive-maintenance',
  },
  {
    id: 'plantes',
    source: 'Maladies des plantes, projet',
    cadre: 'Projet personnel',
    titre: 'Maladies des plantes',
    textes: ['Réseau de neurones convolutif par transfer learning sur PlantVillage (38 classes), avec augmentation de données.'],
    outils: ['TensorFlow', 'Keras'],
  },
];

export const enCours = [
  {
    id: 'skydoc',
    source: 'SkyDoc, en cours',
    titre: 'SkyDoc, copilote documentaire pour la maintenance aéronautique',
    textes: [
      'RAG qui répond aux techniciens à partir des manuels, en citant ses sources, sur un serveur local à un seul GPU. Recherche hybride (BM25 et vecteurs) avec reranking, refus quand aucune source n\'est trouvée, vérification automatique des chiffres cités.',
      "Évaluation prévue : 80 questions de référence, recall@5, fidélité des réponses, taux de refus, temps de réponse.",
    ],
    outils: ['RAG', 'BM25', 'embeddings', 'reranking', 'LLM local'],
  },
  {
    id: 'skystream',
    source: 'SkyStream, en cours',
    titre: 'SkyStream, plateforme de données sur le trafic aérien',
    textes: [
      "Positions d'avions en temps réel (ADS-B, OpenSky) au-dessus du nord de l'Île-de-France, enrichies par la météo, les aéroports et les communes, pour compter les survols, détecter les circuits d'attente et estimer les émissions de CO2.",
      "Objectifs : position visible en moins de 60 s, 30 jours d'historique en SQL, tests de qualité des données, intégration continue.",
    ],
    outils: ['Python', 'streaming', 'PostGIS', 'dbt', 'Docker'],
  },
];

export const formation = {
  id: 'formation',
  source: 'Formation',
  etapes: [
    ['2024 à 2027', "Diplôme d'ingénieur, UTC Compiègne, filière intelligence artificielle et données", 'Machine learning, deep learning, statistiques, traitement du signal, bases de données, réseaux et systèmes informatiques.'],
    ['2022 à 2024', 'Classe préparatoire PSI', "Physique et sciences de l'ingénieur."],
  ],
  langues: 'Français : C2, langue maternelle. Anglais : B2, documentation et échanges techniques.',
};

/* Niveaux : p = en production pendant le stage, j = en projet, c = vu en cours.
   Une compétence n'est cliquable que si un passage de la page la montre (vérifié par les tests). */
export const niveaux = { p: 'En production, pendant le stage', j: 'En projet', c: 'Vu en cours' };
export const competences = [
  ['Données et bases', [['Python', 'p'], ['SQL', 'p'], ['PostgreSQL', 'p'], ['PL/pgSQL', 'p'], ['PostGIS', 'p'], ['FME', 'p'], ['pandas', 'j']]],
  ['Machine learning et MLOps', [['scikit-learn', 'j'], ['XGBoost', 'j'], ['TensorFlow', 'j'], ['Keras', 'j'], ['imbalanced-learn', 'j'], ['MLflow', 'j'], ['Q-learning', 'j']]],
  ['IA générative et RAG', [['RAG', 'p'], ['sentence-transformers', 'p'], ['FAISS', 'p'], ['ChromaDB', 'p'], ['Ollama', 'p'], ['MMR', 'p']]],
  ['API, web et infrastructure', [['FastAPI', 'p'], ['Streamlit', 'p'], ['Vue.js', 'p'], ['PyInstaller', 'p'], ['Docker', 'p'], ['Linux', 'p'], ['Nginx', 'p'], ['systemd', 'p'], ['Apache', 'p'], ['JavaScript', 'j'], ['Go', 'j'], ['Git', 'j'], ['réseaux et systèmes', 'c']]],
  ['Web sémantique et agents', [['OWL', 'j'], ['RDF', 'j'], ['SPARQL', 'j'], ['SWRL', 'j'], ['Protégé', 'j'], ['owlready2', 'j'], ['rdflib', 'j'], ['systèmes multi-agents', 'j']]],
  ['Géospatial et visualisation', [['QGIS', 'p'], ['GeoServer', 'p'], ['PDAL', 'p'], ['GDAL', 'p'], ['rasterio', 'p'], ['laspy', 'p'], ['matplotlib', 'p'], ['Matomo', 'p']]],
];
export const sansPassage = {
  projet: 'MongoDB, Node.js, Express.js et Bash',
  notions: 'PySpark et Power BI',
};

/* Passages interrogés par la recherche. L'identifiant est celui de l'élément dans la page. */
export function passages() {
  const p = [];
  /* le stage passe devant les projets, et une phrase devant une simple liste d'outils */
  const ajoute = (bloc, cle, texte) => p.push({
    id: `${bloc.id}-${cle}`, source: bloc.source, texte,
    poids: (bloc.source.endsWith('stage') ? 1.8 : 1) * (cle === 'outils' ? 0.4 : cle === 'titre' ? 0.6 : 1),
  });
  for (const e of experiences) {
    ajoute(e, 'titre', e.titre); ajoute(e, 'avant', e.avant); ajoute(e, 'apres', e.apres);
    e.details.forEach((t, i) => ajoute(e, `d${i}`, t));
    ajoute(e, 'outils', e.outils.join(', '));
  }
  autresMissions.textes.forEach((t, i) => ajoute(autresMissions, `t${i}`, t));
  for (const e of [...projets, sousBois, ...enCours]) {
    ajoute(e, 'titre', e.titre);
    e.textes.forEach((t, i) => ajoute(e, `t${i}`, t));
    (e.details || []).forEach((t, i) => ajoute(e, `d${i}`, t));
    ajoute(e, 'outils', e.outils.join(', '));
  }
  formation.etapes.forEach(([, titre, texte], i) => ajoute(formation, `t${i}`, `${titre}. ${texte}`));
  ajoute(formation, 'langues', formation.langues);
  return p;
}
