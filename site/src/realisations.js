/* Ce que la page tire de contenu.js : la nature de chaque travail, et les résultats annoncés sous l'ouverture. */
import { autresMissions, enCours, experiences, passages, projets, sousBois } from './contenu.js';
import { creerRecherche } from './recherche.js';

export const chercher = creerRecherche(passages());

export const NATURES = { stage: 'Stage, en production', projet: 'Projet', cours: 'Projet en cours', formation: "Cours à l'UTC" };
const ORDRE = Object.keys(NATURES);
const natureDe = Object.fromEntries([
  ...[...experiences, autresMissions].map((b) => [b.source, 'stage']),
  ...[...projets, sousBois].map((b) => [b.source, 'projet']),
  ...enCours.map((b) => [b.source, 'cours']),
]);

/* Les contextes où la page montre une compétence, du stage vers les cours. */
export const contextes = (nom) => chercher(nom, { exact: true, max: 99 })
  .map((r) => natureDe[r.source] ?? 'formation').sort((a, b) => ORDRE.indexOf(a) - ORDRE.indexOf(b));

export const suite = [
  { id: 'lidar', fort: 'De 62 à 9 secondes', texte: '280 Go de données brutes, traitées 6,9 fois plus vite sur huit cœurs.' },
  { id: 'migration', fort: 'Plus de 20 bases', texte: "PostgreSQL 9.6 vers 15, en production, avec moins d'une heure de coupure." },
  { id: 'insee', fort: 'Plus de 60 fiches', texte: "Vingt ans de données de l'INSEE, mises en page en moins de 3 minutes." },
  { id: 'fraude', fort: '284 000 transactions', texte: 'Un modèle de détection de fraude, AUC-ROC de 0,98, servi par une API.' },
];
