import test from 'node:test';
import assert from 'node:assert/strict';
import { flux } from '../src/flux.js';
import { experiences, passages } from '../src/contenu.js';

test('chaque projet du flux mène à un titre de la page', () => {
  const ids = new Set(passages().map((p) => p.id));
  for (const f of flux) assert.ok(ids.has(`${f.id}-titre`), f.id);
});
test('chaque expérience a sa couleur dans le flux', () => {
  for (const e of experiences) assert.ok(flux.some((f) => f.id === e.id), e.id);
});
