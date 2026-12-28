/* La matrice d'ouverture : une ligne par projet, une colonne par compétence. Une case est pleine
   quand la recherche trouve la compétence, mot pour mot, dans un passage du projet : rien n'est saisi à la main. */
import { competences, passages } from './contenu.js';
import { creerRecherche } from './recherche.js';

export const TYPES = { stage: 'Stage, en production', projet: 'Projet', cours: 'Projet en cours' };

export const lignes = [
  { id: 'rag', nom: 'Assistant RAG', type: 'stage', source: 'Assistant documentaire, stage', resultat: '380 documents', phrase: 'Un assistant local qui répond sur 380 documents et montre les passages qui le justifient.' },
  { id: 'insee', nom: 'Données INSEE', type: 'stage', source: 'Données INSEE, stage', resultat: 'Plus de 60 fiches PDF', phrase: "Vingt ans de données de l'INSEE, collectées et mises en fiches en moins de 3 minutes." },
  { id: 'migration', nom: 'Migrations', type: 'stage', source: 'Migrations en production, stage', resultat: 'Plus de 20 bases', phrase: "Plus de 20 bases PostgreSQL migrées de la version 9.6 à la 15, avec moins d'une heure de coupure." },
  { id: 'lidar', nom: 'Calcul parallèle', type: 'stage', source: 'Pipeline LiDAR, stage', resultat: '6,9 fois plus vite', phrase: 'Un traitement de 280 Go passé de 62 à 9 secondes par fichier, relançable sans écrire de code.' },
  { id: 'autres', nom: 'Web et serveurs', type: 'stage', source: 'Autres missions, stage', resultat: 'Application déployée', ancre: 'autres-t0', phrase: 'Une application web FastAPI déployée sur Linux, un widget en Vue.js et une mesure d’audience hébergée par le Parc.' },
  { id: 'fraude', nom: 'Fraude bancaire', type: 'projet', source: 'Détection de fraude, projet', resultat: 'AUC-ROC de 0,98', phrase: 'Un modèle de détection de fraude entraîné sur 284 000 transactions, AUC-ROC de 0,98, servi par une API.' },
  { id: 'maintenance', nom: 'Maintenance', type: 'projet', source: 'Maintenance prédictive, projet', resultat: 'AUC-ROC de 0,96', phrase: 'Un modèle qui prévoit les pannes de machines, AUC-ROC de 0,96, suivi avec MLflow et servi par une API.' },
  { id: 'ia03', nom: 'Ontologie RAG', type: 'projet', source: 'Ontologie et RAG, IA03', resultat: '49 classes OWL', phrase: 'Une ontologie de 49 classes sur le RAG, peuplée par script puis interrogée en SPARQL.' },
  { id: 'ia04', nom: 'Multi-agents', type: 'projet', source: 'Systèmes multi-agents, IA04', resultat: "Tournoi d'agents", phrase: "Des agents qui communiquent entre eux, programmés en Go, et une stratégie d'apprentissage par renforcement." },
  { id: 'plantes', nom: 'Vision, plantes', type: 'projet', source: 'Maladies des plantes, projet', resultat: '38 classes', phrase: 'Un réseau de neurones convolutif entraîné par transfer learning sur PlantVillage, 38 classes.' },
  { id: 'tx', nom: 'Mémoire d’agents', type: 'projet', source: 'Pipeline RAG mémoriel, recherche', resultat: 'Projet de recherche', phrase: "Recherche sur la mémoire des agents fondés sur des LLM, au laboratoire Heudiasyc de l'UTC." },
  { id: 'sous-bois', nom: 'Sous-bois', type: 'projet', source: 'Sous-bois, projet personnel', resultat: '3,0 cm d’erreur', phrase: 'Une application de traitement et de visualisation 3D dans le navigateur, erreur de 3,0 cm (RMSE) sur un extrait réel.' },
  { id: 'skydoc', nom: 'SkyDoc', type: 'cours', source: 'SkyDoc, en cours', resultat: 'En cours', phrase: 'Un copilote documentaire pour la maintenance aéronautique, qui cite ses sources.' },
  { id: 'skystream', nom: 'SkyStream', type: 'cours', source: 'SkyStream, en cours', resultat: 'En cours', phrase: 'Une plateforme de données en temps réel sur le trafic aérien.' },
];
export const ancreDe = (l) => l.ancre ?? `${l.id}-titre`;

export const chercher = creerRecherche(passages());
const parSource = Object.fromEntries(lignes.map((l) => [l.source, l.id]));
export const typeDe = Object.fromEntries(lignes.map((l) => [l.source, l.type]));

/* compétence -> projets qui la montrent */
export const preuves = new Map(competences.flatMap(([, liste]) => liste.map(([nom]) =>
  [nom, new Set(chercher(nom, { exact: true, max: 99 }).map((r) => parSource[r.source]).filter(Boolean))])).filter(([, s]) => s.size));

export const BRUT = { rangs: [8, 2, 12, 5, 0, 10, 7, 3, 13, 1, 9, 4, 11, 6].map((i) => lignes[i].id), cols: [...preuves.keys()].map((n, i, t) => t[(i * 19) % t.length]) };

/* Range la matrice : les compétences les plus partagées à gauche, puis chaque projet à la suite du précédent.
   Un choix remonte en tête, avec tout ce qui lui est lié. */
export function ranger(choix) {
  const lie = (id, nom) => preuves.get(nom).has(id);
  const devant = (liste, test) => [...liste.filter(test), ...liste.filter((x) => !test(x))];
  let rangs = lignes.map((l) => l.id);
  if (choix?.ligne) rangs = devant(rangs, (id) => id === choix.ligne);
  if (choix?.col) rangs = devant(rangs, (id) => lie(id, choix.col));
  const premier = (nom) => rangs.findIndex((id) => lie(id, nom));
  const partage = (nom) => (preuves.get(nom).size > 1 ? preuves.get(nom).size : 0);
  let cols = [...preuves.keys()].sort((a, b) => partage(b) - partage(a) || premier(a) - premier(b));
  if (choix?.ligne) cols = devant(cols, (nom) => lie(choix.ligne, nom));
  if (choix?.col) cols = devant(cols, (nom) => nom === choix.col);
  return { rangs, cols };
}
