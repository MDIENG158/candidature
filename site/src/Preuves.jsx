import { useMemo, useState } from 'react';
import { competences, niveaux, sansPassage } from './contenu.js';
import { NATURES, chercher, contextes } from './realisations.js';
import { montrer } from './montrer.js';

const Feuille = ({ nature }) => <span aria-hidden="true" className={`f f-${nature}`} />;

function Resultats({ requete, liste, className = '' }) {
  if (!requete) return null;
  return (
    <div className={`feuille p-5 lg:p-9 ${className}`} aria-live="polite">
      {liste.length === 0 ? (
        <p>Aucun passage de la page ne parle de « {requete} ». Essayez un outil (Docker, FastAPI, PostGIS) ou un thème (déploiement, tests, géospatial).</p>
      ) : (
        <>
          <p className="font-titre text-2xl leading-tight">{requete} : {liste.length === 1 ? 'un passage' : `les ${liste.length} meilleurs passages`}</p>
          <ul className="mt-3 divide-y divide-filet">
            {liste.map((r) => (
              <li key={r.id}>
                <a href={`#${r.id}`} onClick={(e) => montrer(e, r.id)} className="group block py-3">
                  <span className="block text-[.9375rem] font-bold underline-offset-4 group-hover:underline">{r.source}</span>
                  <span className="mt-0.5 block leading-normal">
                    {r.morceaux.map(([m, trouve], i) => (trouve ? <mark key={i} className="surligne">{m}</mark> : m))}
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
  const parNom = useMemo(() => Object.fromEntries(competences.flatMap(([, l]) => l.map(([nom]) => [nom, contextes(nom)]))), []);
  const liste = useMemo(() => chercher(requete, { exact }), [requete, exact]);
  const affichee = requete.trim();

  return (
    <div className="mt-12 grid gap-x-20 gap-y-10 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="lg:order-2">
        <div className="lg:sticky lg:top-24">
          <form role="search" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="requete" className="block font-semibold">Une compétence ou une question</label>
            <input id="requete" type="search" autoComplete="off" spellCheck="false" value={requete} placeholder="Docker, tests, déploiement"
              onChange={(e) => setChoix({ requete: e.target.value, exact: false, groupe: null })}
              className="mt-2 h-14 w-full rounded-sm border-2 border-ambre bg-nuit px-4 text-lg text-papier placeholder:text-brume" />
          </form>
          <Resultats requete={affichee} liste={liste} className={`mt-5 ${groupe ? 'hidden lg:block' : ''}`} />
          <p className="mt-5 text-[.9375rem] text-brume">Recherche par mots-clés (BM25) calculée dans votre navigateur. Rien n'est envoyé.</p>
        </div>
      </div>

      <div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[.9375rem]">
          {Object.entries(NATURES).map(([k, nom]) => <li key={k} className="flex items-center gap-2"><Feuille nature={k} />{nom}</li>)}
        </ul>
        <div className="mt-8 gap-x-10 sm:columns-2">
          {competences.map(([titre, items]) => (
            <div key={titre} className="mb-8 break-inside-avoid">
              <h3 className="text-[1.4rem] leading-tight">{titre}</h3>
              <ul className="mt-2">
                {items.map(([nom, niveau]) => {
                  const actif = exact && requete === nom, n = parNom[nom].length;
                  return (
                    <li key={nom}>
                      <button type="button" aria-pressed={actif} onClick={() => setChoix({ requete: nom, exact: true, groupe: titre })}
                        className={`flex min-h-9 w-full items-center justify-between gap-3 px-2 text-left font-medium max-lg:min-h-11 ${actif ? 'bg-papier text-encre' : 'hover:bg-nuit'}`}>
                        {nom}
                        <span aria-hidden="true" className="flex shrink-0 gap-1">{parNom[nom].map((k, i) => <Feuille key={i} nature={k} />)}</span>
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
        <p className="max-w-[34rem] text-brume">Aussi utilisés en projet, sans détail sur cette page : {sansPassage.projet}. Notions de {sansPassage.notions}.</p>
      </div>
    </div>
  );
}
