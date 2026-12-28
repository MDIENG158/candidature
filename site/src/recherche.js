/* Recherche BM25 sur les passages de la page, dans le navigateur. */
const VIDES = new Set('a au aux avec ce ces dans de des du elle en et est il je la le les leur lui ma mais me mes mon ne ni nos notre nous on ou par pas pour qu que qui sa se ses son sur ta te tes ton tu un une vos votre vous y d l j n s t c qu sans plus fait faire avez deja jamais quoi comment tout tous'.split(' '));

/* Équivalences, pour qu'une question de recruteur trouve le bon vocabulaire. */
const EQUIVALENCES = {
  llm: ['ollama', 'llama3', 'rag', 'langage'], ia: ['rag', 'ollama', 'machine', 'learning', 'neurones'],
  genai: ['rag', 'ollama'], generative: ['rag', 'ollama'],
  sql: ['postgresql', 'pgsql', 'postgis'], postgres: ['postgresql'], base: ['postgresql', 'bases'],
  deploiement: ['docker', 'production', 'nginx', 'systemd', 'deployee'],
  deployer: ['docker', 'production', 'nginx', 'systemd', 'deployee'],
  deploye: ['docker', 'production', 'nginx', 'systemd', 'deployee'],
  mlops: ['mlflow', 'docker', 'fastapi'], test: ['tests', 'testes', 'validation'],
  qualite: ['tests', 'validation', 'rmse'], sig: ['qgis', 'geoserver', 'postgis', 'lidar'],
  geospatial: ['qgis', 'geoserver', 'postgis', 'lidar', 'gdal'], cartographie: ['qgis', 'geoserver', 'postgis'],
  performance: ['parallele', 'coeurs', 'gain'], parallelisation: ['parallele', 'coeurs'],
  deep: ['neurones', 'tensorflow', 'keras'], cloud: ['docker'], pipeline: ['chaine'],
  etl: ['pipeline', 'fme', 'api'], utilisateur: ['agents', 'collegues', 'equipe', 'programment'],
  autonomie: ['agents', 'collegues', 'programment'],
};

const plier = (s) => s.toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const normaliser = (mot) => { const m = plier(mot); return m.length > 4 && /[sx]$/.test(m) ? m.slice(0, -1) : m; };
/* « 280 Go » est une taille de fichier, pas le langage Go. */
const sansTailles = (t) => t.replace(/\d\s*Go\b/g, '');
const jetons = (t) => (sansTailles(t).match(/[\p{L}\p{N}]+/gu) || []).map(normaliser).filter((m) => m && !VIDES.has(m));

const echapper = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const motif = (expression) => new RegExp(`(?<![\\p{L}\\p{N}])${echapper(plier(expression))}(?![\\p{L}\\p{N}])`, 'u');

export function creerRecherche(passages) {
  const docs = passages.map((p) => {
    const t = jetons(p.texte), freq = {};
    t.forEach((m) => { freq[m] = (freq[m] || 0) + 1; });
    return { ...p, longueur: t.length, freq, plie: plier(sansTailles(p.texte)) };
  });
  const moyenne = docs.reduce((s, d) => s + d.longueur, 0) / Math.max(1, docs.length);
  const df = {};
  docs.forEach((d) => Object.keys(d.freq).forEach((m) => { df[m] = (df[m] || 0) + 1; }));
  const idf = (m) => Math.log(1 + (docs.length - (df[m] || 0) + 0.5) / ((df[m] || 0) + 0.5));
  const equivalences = Object.fromEntries(Object.entries(EQUIVALENCES).map(([k, v]) => [normaliser(k), v.map(normaliser)]));

  /* exact : le nom doit figurer tel quel dans le passage. C'est aussi la règle pour « Node.js »
     ou « PL/pgSQL », sinon « Node.js » remonterait n'importe quel passage contenant « js ». */
  return function chercher(requete, { exact = false, max = 5 } = {}) {
    const q = requete.trim();
    if (!q) return [];
    const compose = /^[^\s]+[./-][^\s]+$/.test(q);
    const poids = {};
    jetons(q).forEach((m) => {
      poids[m] = 1;
      if (!exact && !compose) (equivalences[m] || []).forEach((e) => { poids[e] ??= 0.6; });
    });
    const re = exact || compose ? motif(q) : null;
    const trouves = docs.filter((d) => !re || re.test(d.plie)).map((d) => {
      let score = 0;
      for (const m in poids) {
        const f = d.freq[m];
        if (f) score += poids[m] * idf(m) * (f * 2.2) / (f + 1.2 * (0.25 + 0.75 * d.longueur / moyenne));
      }
      return { ...d, score: score * (d.poids ?? 1) };
    }).filter((d) => d.score > 0).sort((a, b) => b.score - a.score);
    /* le meilleur passage de chaque projet, pour montrer des preuves variées */
    const vus = new Set();
    return trouves.filter((d) => !vus.has(d.source) && vus.add(d.source)).slice(0, max)
      .map(({ id, source, texte }) => ({ id, source, morceaux: surligner(texte, poids) }));
  };
}

/* Découpe un texte en [morceau, trouvé ?], sans produire de HTML. */
function surligner(texte, poids) {
  return texte.split(/(\d\s*Go\b|[\p{L}\p{N}]+)/u).filter(Boolean)
    .map((m) => [m, normaliser(m) in poids && !VIDES.has(plier(m))]);
}
