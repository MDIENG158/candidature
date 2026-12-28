/* Le flux de l'ouverture : source, traitement, moteur, livrable. Chaque projet garde sa couleur dans toute la page. */
export const flux = [
  { id: 'migration', nom: 'Migration', teinte: 'corail', etapes: [['Plus de 20', 'bases en fin de vie'], ['FME', 'pg_dump'], ['PostgreSQL 15'], ['4 parcs', 'en production']], phrase: "Plus de 20 bases PostgreSQL migrées de la version 9.6 à la 15, avec moins d'une heure de coupure." },
  { id: 'insee', nom: 'INSEE', teinte: 'soleil', etapes: [['API INSEE', '20 ans de chiffres'], ['Python'], ['PostgreSQL 15'], ['Plus de 60', 'fiches PDF']], phrase: "Vingt ans de données de l'INSEE, collectées et mises en fiches en moins de 3 minutes." },
  { id: 'rag', nom: 'Assistant RAG', teinte: 'rose', etapes: [['380', 'documents PDF'], ['Python'], ['FAISS', 'et Ollama'], ['Assistant', 'cite ses sources']], phrase: "Un assistant local qui répond sur 380 documents et montre les passages qui le justifient." },
  { id: 'fraude', nom: 'Fraude', teinte: 'menthe', etapes: [['284 000', 'transactions'], ['Python'], ['XGBoost'], ['API', 'détecte la fraude']], phrase: 'Un modèle de détection de fraude, AUC-ROC de 0,98, servi par une API.' },
  { id: 'maintenance', nom: 'Pannes', teinte: 'ciel', etapes: [['10 000', 'relevés machines'], ['Python'], ['Random Forest'], ['API', 'prévoit les pannes']], phrase: 'Un modèle qui prévoit les pannes de machines, AUC-ROC de 0,96, suivi avec MLflow et servi par une API.' },
  { id: 'lidar', nom: 'Calcul parallèle', teinte: 'lilas', etapes: [['280 Go', 'de points bruts'], ['Python'], ['8 cœurs', 'en parallèle'], ['1 428', 'modèles livrés']], phrase: 'Un traitement de 280 Go passé de 62 à 9 secondes par fichier, relançable sans écrire de code.' },
];

/* Calcule blocs et rubans. Deux projets voisins qui partagent une étape partagent le bloc. */
export function tracer({ colonnes, blocs, xs, epais, ecart }) {
  const y = (i) => i * (epais + ecart);
  const noeuds = [], rubans = [];
  colonnes.forEach((c, k) => {
    flux.forEach((f, i) => {
      const cle = f.etapes[c].join(' '), dernier = noeuds.at(-1);
      if (dernier && dernier.c === c && dernier.cle === cle && c !== 0 && c !== 3) { dernier.h = y(i) + epais - dernier.y; dernier.ids.push(f.id); }
      else noeuds.push({ c, cle, x: xs[k], y: y(i), l: blocs[k], h: epais, lignes: f.etapes[c], ids: [f.id], teinte: c === 0 || c === 3 ? f.teinte : null });
    });
  });
  /* dans un bloc partagé, les rubans se resserrent au centre */
  const port = (n, id) => n.y + n.h / 2 + (n.ids.indexOf(id) - (n.ids.length - 1) / 2) * epais;
  for (const f of flux) for (let k = 0; k + 1 < colonnes.length; k++) {
    const [a, b] = [colonnes[k], colonnes[k + 1]].map((c) => noeuds.find((n) => n.c === c && n.ids.includes(f.id)));
    const x1 = a.x + a.l, x2 = b.x, m = (x1 + x2) / 2, e = epais / 2, y1 = port(a, f.id), y2 = port(b, f.id);
    rubans.push({ id: f.id, teinte: f.teinte, axe: `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`,
      d: `M${x1} ${y1 - e}C${m} ${y1 - e} ${m} ${y2 - e} ${x2} ${y2 - e}V${y2 + e}C${m} ${y2 + e} ${m} ${y1 + e} ${x1} ${y1 + e}Z` });
  }
  return { noeuds, rubans, hauteur: y(flux.length - 1) + epais };
}
