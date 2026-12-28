import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BRUT, ancreDe, chercher, lignes, preuves, ranger } from '../src/matrice.js';
import { enCours, experiences, passages, projets, sousBois } from '../src/contenu.js';

const parId = (a, b) => a.localeCompare(b);

test('chaque ligne de la matrice mène à un passage de la page et chaque projet a sa ligne', () => {
  const ids = new Set(passages().map((p) => p.id)), sources = new Set(passages().map((p) => p.source));
  for (const l of lignes) { assert.ok(ids.has(ancreDe(l)), l.id); assert.ok(sources.has(l.source), l.source); }
  for (const e of [...experiences, ...projets, sousBois, ...enCours]) assert.ok(lignes.some((l) => l.id === e.id && l.source === e.source), e.id);
});
test('ranger ne perd ni projet ni compétence', () => {
  for (const o of [BRUT, ranger(null), ranger({ col: 'Docker' }), ranger({ ligne: 'fraude' })]) {
    assert.deepEqual([...o.rangs].sort(parId), lignes.map((l) => l.id).sort(parId));
    assert.deepEqual([...o.cols].sort(parId), [...preuves.keys()].sort(parId));
  }
});
test('un choix passe en tête avec ce qui lui est lié', () => {
  const n = preuves.get('Docker').size, o = ranger({ col: 'Docker' });
  assert.equal(o.cols[0], 'Docker');
  assert.ok(o.rangs.slice(0, n).every((id) => preuves.get('Docker').has(id)));
  assert.equal(ranger({ ligne: 'fraude' }).rangs[0], 'fraude');
});
test('la grille mobile a autant de colonnes que de compétences', () => {
  assert.ok(readFileSync(new URL('../src/style.css', import.meta.url), 'utf8').includes(`repeat(${preuves.size}, minmax(0, 1fr))`), String(preuves.size));
});
test('chaque chiffre annoncé dans la matrice figure dans le contenu du projet', () => {
  for (const l of lignes) {
    const texte = passages().filter((p) => p.source === l.source).map((p) => p.texte).join(' ');
    for (const n of `${l.resultat} ${l.phrase}`.match(/\d[\d\s,]*\d|\d/g) ?? []) assert.ok(texte.includes(n), `${l.id} : ${n}`);
  }
});
