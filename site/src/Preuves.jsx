import { useMemo, useState } from 'react';
import { competences, niveaux, sansPassage } from './contenu.js';
import { TYPES, chercher, typeDe } from './matrice.js';
import { montrer } from './montrer.js';
import { CASE } from './teintes.js';

const ORDRE = ['stage', 'projet', 'cours', 'formation'];
const LEGENDE = { ...TYPES, formation: "Cours à l'UTC" };

function Resultats({ requete, liste, className = '' }) {
  if (!requete) return null;
  return (
    <div className={className} aria-live="polite">
      {liste.length === 0 ? (
        <p>Aucun passage de la page ne parle de « {requete} ». Essayez un outil (Docker, FastAPI, PostGIS) ou un thème (déploiement, tests, géospatial).</p>
      ) : (
        <>
          <p className="font-semibold">{requete} : {liste.length === 1 ? 'un passage' : `les ${liste.length} meilleurs passages`}</p>
          <ul className="mt-2 divide-y divide-filet border-y border-filet">
            {liste.map((r) => (
              <li key={r.id}>
                <a href={`#${r.id}`} onClick={(e) => montrer(e, r.id)} className="group block py-3">
                  <span className="block text-[.9375rem] font-bold underline-offset-4 group-hover:underline">{r.source}</span>
                  <span className="mt-0.5 block leading-normal">
                    {r.morceaux.map(([m, trouve], i) => (trouve ? <mark key={i} className="bg-safran text-encre">{m}</mark> : m))}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default function Preuves() {
  const [choix, setChoix] = useState({ requete: 'PostgreSQL', exact: true, groupe: null });
  const { requete, exact, groupe } = choix;
  const contextes = useMemo(() => Object.fromEntries(competences.flatMap(([, l]) => l.map(([nom]) => [nom,
    chercher(nom, { exact: true, max: 99 }).map((r) => typeDe[r.source] ?? 'formation').sort((a, b) => ORDRE.indexOf(a) - ORDRE.indexOf(b))]))), []);
  const liste = useMemo(() => chercher(requete, { exact }), [requete, exact]);
  const affichee = requete.trim();

  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)]">
      <div className="lg:order-2">
        <div className="lg:sticky lg:top-24">
          <form role="search" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="requete" className="block font-semibold">Une compétence ou une question</label>
            <input id="requete" type="search" autoComplete="off" spellCheck="false" value={requete} placeholder="Docker, tests, déploiement"
              onChange={(e) => setChoix({ requete: e.target.value, exact: false, groupe: null })}
              className="mt-2 h-13 w-full border-2 border-encre bg-papier px-4 text-lg placeholder:text-gris" />
          </form>
          <Resultats requete={affichee} liste={liste} className={`mt-5 ${groupe ? 'hidden lg:block' : ''}`} />
          <p className="mt-4 text-sm text-gris">Recherche par mots-clés (BM25) calculée dans votre navigateur. Rien n'est envoyé.</p>
        </div>
      </div>

      <div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[.9375rem]">
          {ORDRE.map((k) => <li key={k} className="flex items-center gap-2"><span aria-hidden="true" className={`size-3.5 ${CASE[k]}`} />{LEGENDE[k]}</li>)}
        </ul>
        <div className="mt-8 gap-x-10 sm:columns-2">
          {competences.map(([titre, items]) => (
            <div key={titre} className="mb-8 break-inside-avoid">
              <h3 className="text-lg leading-tight">{titre}</h3>
              <ul className="mt-2">
                {items.map(([nom, niveau]) => {
                  const actif = exact && requete === nom, n = contextes[nom].length;
                  return (
                    <li key={nom}>
                      <button type="button" aria-pressed={actif} onClick={() => setChoix({ requete: nom, exact: true, groupe: titre })}
                        className={`flex min-h-9 w-full items-center justify-between gap-3 px-2 text-left font-medium max-lg:min-h-11 ${actif ? 'bg-safran' : 'hover:bg-papier'}`}>
                        {nom}
                        <span aria-hidden="true" className="flex shrink-0 gap-0.5">{contextes[nom].map((t, i) => <span key={i} className={`size-3.5 ${CASE[t]}`} />)}</span>
                        <span className="sr-only">, {n} {n > 1 ? 'contextes' : 'contexte'}, {niveaux[niveau]}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {groupe === titre && <Resultats requete={affichee} liste={liste} className="mt-4 lg:hidden" />}
            </div>
          ))}
        </div>
        <p className="max-w-[34rem] text-gris">Aussi utilisés en projet, sans détail sur cette page : {sansPassage.projet}. Notions de {sansPassage.notions}.</p>
      </div>
    </div>
  );
}
