import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { BRUT, TYPES, ancreDe, chercher, lignes, preuves, ranger } from './matrice.js';
import { montrer } from './montrer.js';
import { CASE } from './teintes.js';

const LIGNE = Object.fromEntries(lignes.map((l) => [l.id, l]));
const useAvantAffichage = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/* Fait glisser chaque case, nom de ligne et nom de colonne de son ancien rang vers le nouveau. */
function glisser(table, avant, apres, duree) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rang = table.querySelector('tbody tr'), temoin = rang?.querySelector('td');
  if (!temoin) return;
  const L = temoin.getBoundingClientRect().width, H = rang.getBoundingClientRect().height;
  table.querySelectorAll('[data-bouge]').forEach((el) => {
    const { l, c } = el.dataset;
    const dx = c ? (avant.cols.indexOf(c) - apres.cols.indexOf(c)) * L : 0;
    const dy = l ? (avant.rangs.indexOf(l) - apres.rangs.indexOf(l)) * H : 0;
    if (!dx && !dy) return;
    el.animate([{ translate: `${dx}px ${dy}px` }, { translate: '0px 0px' }],
      { duration: duree, delay: c ? apres.cols.indexOf(c) * 5 : 0, easing: 'cubic-bezier(.6, 0, .15, 1)', fill: 'backwards' });
  });
}

function Lecture({ choix }) {
  if (choix?.ligne) {
    const l = LIGNE[choix.ligne];
    return <><strong>{l.nom}</strong>, {TYPES[l.type].toLowerCase()}. {l.phrase} <a href={`#${ancreDe(l)}`} onClick={(e) => montrer(e, ancreDe(l))} className="font-bold lien">Lire la suite</a></>;
  }
  if (choix?.col) {
    const n = preuves.get(choix.col).size, [r] = chercher(choix.col, { exact: true });
    return <><strong>{choix.col}</strong>, {n > 1 ? `${n} projets` : 'un projet'}. {r.morceaux.map(([m]) => m).join('')} <a href={`#${r.id}`} onClick={(e) => montrer(e, r.id)} className="font-bold lien">Voir la preuve</a></>;
  }
  return <>Une case pleine, une preuve à lire sur cette page. Choisissez un projet ou une compétence : la matrice se range autour.</>;
}

export default function Matrice() {
  const [choix, setChoix] = useState(null);
  const { rangs, cols } = useMemo(() => ranger(choix), [choix]);
  const table = useRef(null), ordre = useRef(null), lecture = useRef(null);
  useAvantAffichage(() => {
    glisser(table.current, ordre.current ?? BRUT, { rangs, cols }, ordre.current ? 650 : 1300);
    ordre.current = { rangs, cols };
  }, [rangs, cols]);
  const choisir = (n) => setChoix((c) => (c && c.ligne === n.ligne && c.col === n.col ? null : n));
  /* sur petit écran la ligne choisie remonte en tête : on y ramène aussi le lecteur */
  const choisirLigne = (id) => {
    choisir({ ligne: id });
    if (choix?.ligne !== id && matchMedia('(width < 64rem)').matches) lecture.current.scrollIntoView();
  };
  const vif = (l, c) => !choix || choix.ligne === l || choix.col === c;

  return (
    <div className="flex flex-col">
      <div ref={lecture} className="scroll-mt-4 lg:order-2 lg:mt-5">
      <div className="grid gap-x-12 gap-y-4 lg:grid-cols-[minmax(0,1fr)_auto]">
        <p aria-live="polite" className="max-w-[46rem] leading-normal text-pretty max-lg:min-h-24 lg:min-h-12"><Lecture choix={choix} /></p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 self-start text-[.9375rem]">
          <label className="flex items-center gap-2 font-semibold">Ranger par
            <select value={choix?.col ?? ''} onChange={(e) => setChoix(e.target.value ? { col: e.target.value } : null)} className="h-11 w-48 border-2 border-encre bg-safran px-2 font-semibold">
              <option value="">{choix?.ligne ? LIGNE[choix.ligne].nom : 'fréquence'}</option>
              {[...preuves.keys()].sort((a, b) => a.localeCompare(b, 'fr')).map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <button type="button" disabled={!choix} onClick={() => setChoix(null)} className="min-h-11 font-semibold underline underline-offset-4 max-lg:disabled:hidden lg:disabled:invisible">Tout revoir</button>
        </div>
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[.9375rem]">
        {Object.entries(TYPES).map(([k, nom]) => <li key={k} className="flex items-center gap-2"><span aria-hidden="true" className={`size-3.5 ${CASE[k]}`} />{nom}</li>)}
      </ul>
      </div>
      <table ref={table} role="table" className="matrice max-lg:mt-6">
        <caption className="sr-only">Compétences montrées par chaque projet</caption>
        <colgroup><col className="col-nom" />{cols.map((c) => <col key={c} />)}<col className="col-resultat" /></colgroup>
        <thead role="rowgroup">
          <tr role="row">
            <td role="cell" />
            {cols.map((c) => (
              <th key={c} role="columnheader" scope="col">
                <button type="button" data-bouge="" data-c={c} aria-pressed={choix?.col === c} onClick={() => choisir({ col: c })}><span>{c}</span></button>
              </th>
            ))}
            <th role="columnheader" scope="col" className="resultat"><span className="sr-only">Résultat</span></th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rangs.map((id) => {
            const l = LIGNE[id];
            return (
              <tr key={id} role="row">
                <th role="rowheader" scope="row">
                  <button type="button" data-bouge="" data-l={id} aria-pressed={choix?.ligne === id} onClick={() => choisirLigne(id)} className={l.type === 'stage' ? 'font-bold' : 'font-medium'}>{l.nom}</button>
                </th>
                {cols.map((c) => (
                  <td key={c} role="cell">
                    {preuves.get(c).has(id) && <span data-bouge="" data-l={id} data-c={c} title={`${c}, ${l.nom}`} onClick={() => choisir({ col: c })} className={`case ${vif(id, c) ? CASE[l.type] : 'case-pale'}`}><span className="sr-only">{c}</span></span>}
                  </td>
                ))}
                <td role="cell" className="resultat"><span data-bouge="" data-l={id}>{l.resultat}</span></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
