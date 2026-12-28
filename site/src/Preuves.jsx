import { useMemo, useState } from 'react';
import { competences, niveaux, passages, sansPassage } from './contenu.js';
import { creerRecherche } from './recherche.js';

const STYLES = {
  p: 'border-encre bg-encre text-papier hover:bg-bleu hover:border-bleu',
  j: 'border-encre bg-papier hover:bg-brume',
  c: 'border-dashed border-gris bg-papier text-gris hover:bg-brume',
};

/* Ouvre le détail si besoin, fait défiler jusqu'au passage et le surligne un instant. */
function montrer(e, id) {
  const cible = document.getElementById(id);
  if (!cible) return;
  e.preventDefault();
  const repli = cible.closest('details');
  if (repli) repli.open = true;
  cible.classList.remove('cible-fin');
  cible.classList.add('cible');
  cible.tabIndex = -1;
  cible.focus({ preventScroll: true });
  cible.scrollIntoView({ block: 'center' });
  setTimeout(() => { cible.classList.add('cible-fin'); cible.classList.remove('cible'); }, 1800);
}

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
                  <span className="block text-[.9375rem] font-semibold text-bleu group-hover:underline">{r.source}</span>
                  <span className="mt-0.5 block leading-normal">
                    {r.morceaux.map(([m, trouve], i) => (trouve ? <mark key={i} className="bg-soleil text-encre">{m}</mark> : m))}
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
  const chercher = useMemo(() => creerRecherche(passages()), []);
  const [choix, setChoix] = useState({ requete: 'PostgreSQL', exact: true, groupe: null });
  const { requete, exact, groupe } = choix;
  const compte = useMemo(() => Object.fromEntries(competences.flatMap(([, l]) => l.map(([nom]) => [nom, chercher(nom, { exact: true, max: 99 }).length]))), [chercher]);
  const liste = useMemo(() => chercher(requete, { exact }), [chercher, requete, exact]);
  const affichee = requete.trim();

  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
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
          {Object.entries(niveaux).map(([k, nom]) => (
            <li key={k} className="flex items-center gap-2"><span aria-hidden="true" className={`h-4 w-6 border pointer-events-none ${STYLES[k]}`} />{nom}</li>
          ))}
        </ul>
        {competences.map(([titre, items]) => (
          <div key={titre} className="mt-7">
            <h3 className="font-semibold">{titre}</h3>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {items.map(([nom, niveau]) => {
                const actif = exact && requete === nom;
                return (
                  <li key={nom}>
                    <button type="button" aria-pressed={actif} onClick={() => setChoix({ requete: nom, exact: true, groupe: titre })}
                      className={`min-h-10 border px-3 text-[.9375rem] font-medium ${actif ? 'border-bleu bg-bleu text-papier' : STYLES[niveau]}`}>
                      {nom} <span className="font-normal tabular-nums opacity-80">{compte[nom]}</span><span className="sr-only"> {compte[nom] > 1 ? 'contextes' : 'contexte'}, {niveaux[niveau]}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {groupe === titre && <Resultats requete={affichee} liste={liste} className="mt-4 lg:hidden" />}
          </div>
        ))}
        <p className="mt-7 max-w-[34rem] text-gris">Aussi utilisés en projet, sans détail sur cette page : {sansPassage.projet}. Notions de {sansPassage.notions}.</p>
      </div>
    </div>
  );
}
