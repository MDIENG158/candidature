import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { NATURES, contextes, suite } from '../src/realisations.js';
import { competences, experiences, passages } from '../src/contenu.js';

test('chaque résultat annoncé mène à un titre de la page et ses chiffres figurent dans le contenu', () => {
  for (const r of suite) {
    assert.ok(passages().some((p) => p.id === `${r.id}-titre`), r.id);
    const texte = passages().filter((p) => p.id.startsWith(`${r.id}-`)).map((p) => p.texte).join(' ');
    for (const n of `${r.fort} ${r.texte}`.match(/\d[\d\s.,]*\d|\d/g)) assert.ok(texte.includes(n), `${r.id} : ${n}`);
  }
});
test('chaque compétence a au moins un contexte connu', () => {
  for (const [, liste] of competences) for (const [nom] of liste) {
    const c = contextes(nom);
    assert.ok(c.length && c.every((k) => k in NATURES), nom);
  }
});
test('la scène complète contient autant de feuilles que de documents annoncés', () => {
  const total = Number(readFileSync(new URL('../src/scene.js', import.meta.url), 'utf8').match(/export const FEUILLES = (\d+)/)[1]);
  assert.equal(total, experiences.find((e) => e.id === 'rag').volume.n);
});
