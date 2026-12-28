import test from 'node:test';
import assert from 'node:assert/strict';
import { creerRecherche } from '../src/recherche.js';
import { competences, passages, sansPassage } from '../src/contenu.js';

const chercher = creerRecherche(passages());

test('les identifiants de passages sont uniques', () => {
  const ids = passages().map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
});
test('chaque compétence cliquable est montrée par un passage', () => {
  for (const [, liste] of competences) for (const [nom] of liste) assert.ok(chercher(nom, { exact: true }).length, nom);
});
test('les compétences sans passage ne renvoient pas de fausse preuve', () => {
  for (const nom of `${sansPassage.projet}, ${sansPassage.notions}`.split(/, | et /)) assert.deepEqual(chercher(nom), [], nom);
});
test('RAG montre d\'abord le stage', () => {
  assert.equal(chercher('RAG', { exact: true })[0].source, 'Assistant documentaire, stage');
});
test('Go désigne le langage, pas les gigaoctets', () => {
  assert.ok(chercher('Go', { exact: true }).every((r) => r.source.includes('IA04')));
});
test('une question en langage courant trouve le bon passage', () => {
  assert.ok(chercher('déploiement').length >= 3);
  assert.ok(chercher('avez-vous fait du SQL ?').some((r) => r.source.startsWith('Migrations')));
  assert.deepEqual(chercher('blockchain'), []);
  assert.deepEqual(chercher('   '), []);
});
test('le français est indiqué C2', () => {
  assert.ok(passages().find((p) => p.id === 'formation-langues').texte.startsWith('Français : C2'));
});
