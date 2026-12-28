import { useState } from 'react';
import { flux, tracer } from './flux.js';
import { FOND } from './teintes.js';

const GRAND = { colonnes: [0, 1, 2, 3], xs: [0, 372, 664, 1016], blocs: [200, 120, 150, 200], epais: 50, ecart: 14 };
const PETIT = { colonnes: [0, 2, 3], xs: [0, 131, 246], blocs: [114, 98, 114], epais: 46, ecart: 12 };

function Schema({ plan, choix, choisir, corps, className }) {
  const { noeuds, rubans, hauteur } = tracer(plan), large = plan.xs.at(-1) + plan.blocs.at(-1);
  const vif = (ids) => !choix || ids.includes(choix);
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${large} ${hauteur}`} className={`h-auto w-full ${className}`}>
      {rubans.map((r, i) => (
        <g key={i} onClick={() => choisir(r.id)} className={`cursor-pointer transition-opacity duration-300 ${vif([r.id]) ? '' : 'opacity-15'}`}>
          <path d={r.d} className={`ruban ${FOND[r.teinte]}`} />
          {choix === r.id && <path d={r.axe} fill="none" strokeWidth="6" strokeLinecap="round" className="grains stroke-encre" />}
        </g>
      ))}
      {noeuds.map((n) => (
        <g key={`${n.c}-${n.y}`} onClick={() => choisir(n.ids.length === 1 ? n.ids[0] : null)} className={`cursor-pointer transition-opacity duration-300 ${vif(n.ids) ? '' : 'opacity-15'}`}>
          <rect x={n.x} y={n.y} width={n.l} height={n.h} className={n.teinte ? FOND[n.teinte] : 'fill-papier'} />
          {n.lignes.map((t, i) => (
            <text key={t} x={n.teinte ? n.x + corps * 0.65 : n.x + n.l / 2} y={n.y + n.h / 2 + corps * (0.35 + (i - (n.lignes.length - 1) / 2) * 1.18)}
              textAnchor={n.teinte ? 'start' : 'middle'} fontSize={i ? corps * 0.86 : corps} className={`fill-encre ${i ? 'font-medium' : 'font-bold'}`}>{t}</text>
          ))}
        </g>
      ))}
    </svg>
  );
}

export default function Flux() {
  const [choix, setChoix] = useState(null);
  const choisir = (id) => setChoix((c) => (c === id ? null : id));
  const f = flux.find((x) => x.id === choix);
  return (
    <figure>
      <Schema plan={GRAND} choix={choix} choisir={choisir} corps={17} className="max-lg:hidden" />
      <Schema plan={PETIT} choix={choix} choisir={choisir} corps={12.5} className="mx-auto max-w-[36rem] lg:hidden" />
      <figcaption className="mt-6 lg:flex lg:items-start lg:justify-between lg:gap-6">
        <div role="group" aria-label="Suivre un projet dans le flux" className="flex flex-wrap gap-2">
          {flux.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === choix} onClick={() => choisir(x.id)}
              className="flex min-h-11 items-center gap-2 border border-papier/60 px-3 text-[.9375rem] font-semibold hover:border-papier aria-pressed:border-papier aria-pressed:bg-papier aria-pressed:text-encre">
              <svg aria-hidden="true" className="size-3"><rect width="12" height="12" className={FOND[x.teinte]} /></svg>{x.nom}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-4 min-h-18 lg:mt-0 lg:w-[25rem] lg:shrink-0">
          {f ? <>{f.phrase} <a href={`#${f.id}-titre`} className="font-semibold underline underline-offset-4 hover:text-soleil">Lire la suite</a></>
            : 'Six projets, de la donnée brute à l\'outil livré. Choisissez-en un pour suivre son trajet.'}
        </p>
      </figcaption>
    </figure>
  );
}
