import { useEffect, useState } from 'react';
import { autresMissions, enCours, experiences, formation, liens, projets, sousBois } from './contenu.js';
import Preuves from './Preuves.jsx';
import { suite } from './realisations.js';
import Scene from './Scene.jsx';

const ancre = (b, k) => ({ id: `${b.id}-${k}` });
const externe = { rel: 'noopener noreferrer' };

function Outils({ bloc, className = '' }) {
  return <p {...ancre(bloc, 'outils')} className={`text-[.9375rem] leading-normal ${className}`}>{bloc.outils.join(', ')}</p>;
}

function Details({ bloc, titre }) {
  return (
    <details className="group mt-3">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold underline-offset-4 hover:underline">
        <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 transition-transform group-open:rotate-45"><path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="2" /></svg>
        {titre}
      </summary>
      <ul className="mt-1 max-w-[42rem] list-disc space-y-2 pb-2 pl-5 ">
        {bloc.details.map((t, i) => <li key={i} {...ancre(bloc, `d${i}`)}>{t}</li>)}
      </ul>
    </details>
  );
}

/* Deux barres à la même échelle, depuis zéro. */
function Mesure({ legende, unite, valeurs }) {
  const max = Math.max(...valeurs.map(([, v]) => v));
  return (
    <figure className="sombre mt-10 bg-nuit p-5 text-papier lg:p-8">
      <figcaption className="font-semibold">{legende}</figcaption>
      <dl className="mt-4 space-y-2">
        {valeurs.map(([nom, v], i) => (
          <div key={nom} className={`relative isolate flex h-14 items-center gap-3 lg:h-20 ${i ? 'pl-[17.5%]' : 'pl-4 lg:pl-6'}`}>
            <dt className="font-semibold">{nom}</dt>
            <dd className="font-titre text-3xl lg:text-5xl">
              {v} {unite}
              <svg aria-hidden="true" className="absolute inset-0 -z-10 size-full"><rect width={`${(v / max) * 100}%`} height="100%" className={i ? 'fill-ambre' : 'fill-gris'} /></svg>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

/* Une petite feuille = un élément traité, même échelle partout : les piles se comparent à l'œil. */
function Piles() {
  const cols = 42;
  return (
    <figure className="mt-14 mb-24 lg:mb-32">
      <div className="grid items-end gap-x-12 gap-y-9 lg:grid-cols-4">
        {experiences.map(({ id, volume: { n, texte } }) => {
          let d = '';
          for (let i = 0; i < n; i++) d += `M${(i % cols) * 8} ${-Math.floor(i / cols) * 10 - 8}h6v8h-6z`;
          const rangs = Math.ceil(n / cols), [nombre, reste] = texte.match(/^(.*\d)\s(.*)$/).slice(1);
          return (
            <a key={id} href={`#${id}-titre`} className="group block">
              <svg aria-hidden="true" viewBox={`0 ${-rangs * 10 + 2} ${cols * 8 - 2} ${rangs * 10 - 2}`} className="h-auto w-full fill-encre"><path d={d} /></svg>
              <span className="mt-4 block font-titre text-3xl leading-none lg:text-[2.6rem]">{nombre}</span>
              <span className="mt-2 block underline-offset-4 group-hover:underline">{reste}</span>
            </a>
          );
        })}
      </div>
      <figcaption className="mt-6 text-gris">Une petite feuille par élément traité, à la même échelle.</figcaption>
    </figure>
  );
}

function Experience({ e }) {
  return (
    <article className="mb-24 last:mb-0 lg:mb-32">
      <h3 {...ancre(e, 'titre')} className="max-w-[21em] text-[1.9rem] leading-[1.1] lg:text-[2.9rem]">{e.titre}</h3>
      <div className="mt-7 grid gap-x-14 gap-y-6 lg:mt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="max-w-[29rem]">
          <p className="font-bold">Avant</p>
          <p {...ancre(e, 'avant')} className="mt-2 text-gris">{e.avant}</p>
        </div>
        <div>
          <p className="font-bold">Après</p>
          <p {...ancre(e, 'apres')} className="mt-2 text-[1.4rem] leading-[1.6] font-medium lg:text-[1.85rem] lg:leading-[1.55]"><span className="surligne">{e.apres}</span></p>
        </div>
      </div>
      {e.mesure && <Mesure {...e.mesure} />}
      <div className="mt-4 grid gap-x-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Outils bloc={e} className="mt-3 text-gris lg:mt-[1.4rem]" />
        <Details bloc={e} titre="Comment je l'ai fait" />
      </div>
    </article>
  );
}

function Projet({ p }) {
  return (
    <article>
      <h3 {...ancre(p, 'titre')} className="text-[1.65rem] leading-[1.15] lg:text-[1.9rem]">{p.titre}</h3>
      {p.cadre && <p className="mt-2 font-semibold">{p.cadre}</p>}
      <div className="mt-3">
        {p.textes.map((t, i) => <p key={i} {...ancre(p, `t${i}`)} className="mb-2.5">{t}</p>)}
        <Outils bloc={p} className="opacity-85" />
        {p.lien && <p className="mt-2"><a href={p.lien} {...externe} className="inline-block py-1 font-semibold lien">Voir le code sur GitHub</a></p>}
        {p.details && <Details bloc={p} titre="Comment nous l'avons fait" />}
      </div>
    </article>
  );
}

function Intro({ id, titre, children }) {
  return (
    <>
      <h2 id={`h-${id}`} className="titre-section">{titre}</h2>
      {children && <p className="mt-5 max-w-[42rem] text-lg leading-normal lg:text-xl lg:leading-normal">{children}</p>}
    </>
  );
}

/* L'adresse n'existe pas dans le HTML publié : elle est assemblée au chargement. */
function useAdresse() {
  const [adresse, setAdresse] = useState('');
  useEffect(() => setAdresse(liens.courriel.join('@')), []);
  return adresse;
}

function Copier({ adresse }) {
  const [etat, setEtat] = useState('Copier l’adresse');
  if (!adresse) return null;
  const copier = async () => {
    try { await navigator.clipboard.writeText(adresse); setEtat('Adresse copiée'); } catch { setEtat('Copie refusée, sélectionnez l’adresse'); }
  };
  return <button type="button" onClick={copier} aria-live="polite" className="min-h-11 border border-papier px-4 font-semibold hover:bg-papier hover:text-encre">{etat}</button>;
}

const NAV = [['experiences', 'Expériences'], ['competences', 'Compétences'], ['projets', 'Projets'], ['contact', 'Contact']];

export default function App() {
  const adresse = useAdresse();
  const ecrire = adresse ? `mailto:${adresse}` : '#contact';
  return (
    <>
      <a href="#contenu" className="sr-only z-20 bg-ambre px-4 py-3 text-encre focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Aller au contenu</a>
      <header className="sombre sans-impression bg-nuit text-papier md:sticky md:top-0 md:z-20">
        <div className="cadre flex flex-wrap items-center justify-between gap-x-8 pt-2 md:py-3">
          <a href="#contenu" className="py-2 font-bold">Portfolio data</a>
          <nav aria-label="Navigation principale" className="flex flex-wrap gap-x-4 text-[.9375rem] font-medium max-md:order-3 max-md:w-full max-md:justify-between md:ml-auto md:gap-x-7">
            {NAV.map(([id, nom]) => <a key={id} href={`#${id}`} className="py-2.5 underline-offset-4 hover:underline">{nom}</a>)}
          </nav>
          <a href={liens.cv} className="py-2 font-semibold text-ambre lien">CV en PDF</a>
        </div>
      </header>

      <main id="contenu">
        <div className="sombre ouverture text-papier">
          <Scene />
          <div className="cadre">
            <h1 className="text-[clamp(2.9rem,15.6vw,4.6rem)] leading-[.95] tracking-[-.025em] lg:text-[clamp(4.2rem,7vw,7rem)]">Mohamed <span className="max-lg:block">DIENG</span></h1>
            <p className="mt-4 font-titre text-[2.05rem] leading-[1.06] text-ambre lg:mt-5 lg:text-[3.6rem]">380 documents. <span className="block">La bonne page.</span></p>
            <p className="mt-5 max-w-[32rem] text-lg leading-snug lg:mt-6 lg:text-[1.3rem] lg:leading-snug">Ingénieur data en formation. Je transforme des données brutes en outils que des équipes utilisent.</p>
            <p className="mt-3 max-w-[32rem] leading-normal"><strong>Stage de fin d'études</strong> de six mois dès février 2027, puis <strong>CDI</strong> après mon diplôme de l'UTC Compiègne. Partout en France.</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 font-semibold lg:mt-6">
              <a href={ecrire} className="rounded-sm bg-ambre px-5 py-3 text-encre hover:bg-papier max-sm:mr-20">Écrire un e-mail</a>
              <a href={liens.cv} className="py-2 lien">Télécharger le CV</a>
              <a href={liens.linkedin} {...externe} className="py-2 lien">LinkedIn</a>
              <a href={liens.github} {...externe} className="py-2 lien">GitHub</a>
            </div>
          </div>
        </div>

        <section aria-labelledby="h-suite" className="sombre bg-nuit text-papier">
          <div className="cadre pb-16 lg:pb-24">
            <h2 id="h-suite" className="sr-only">Autres résultats</h2>
            <ul className="divide-y divide-gris">
              {suite.map((r) => (
                <li key={r.id}>
                  <a href={`#${r.id}-titre`} className="group grid items-baseline gap-x-10 py-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:py-6">
                    <span className="font-titre text-[2.1rem] leading-[1.1] group-hover:text-ambre lg:text-[3.1rem]">{r.fort}</span>
                    <span className="mt-1 text-brume underline-offset-4 group-hover:underline lg:text-lg">{r.texte}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experiences" aria-labelledby="h-experiences">
          <div className="cadre py-20 lg:py-32">
            <Intro id="experiences" titre="Expériences"><strong>Stage ingénieur SIG et données</strong>, Parc naturel régional Oise-Pays de France, février à juillet 2026. Quatre jeux de données, et ce qui a changé pour les équipes.</Intro>
            <Piles />
            {experiences.map((e) => <Experience key={e.id} e={e} />)}
            <div className="mt-24 lg:mt-32 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
              <h3 className="text-[1.9rem] leading-tight">Aussi pendant ce stage</h3>
              <div className="mt-4 lg:mt-1">
                <ul className="list-disc space-y-2 pl-5">
                  {autresMissions.textes.map((t, i) => <li key={i} {...ancre(autresMissions, `t${i}`)}>{t}</li>)}
                </ul>
                <p className="mt-5 font-semibold">Le code du stage appartient au Parc. Je peux en faire une démonstration en entretien.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="competences" aria-labelledby="h-competences" className="sombre bg-vin text-papier">
          <div className="cadre py-20 lg:py-32">
            <Intro id="competences" titre="Compétences, preuves à l'appui">Choisissez une compétence ou posez une question : la page retrouve les passages qui le prouvent.</Intro>
            <Preuves />
          </div>
        </section>

        <section id="projets" aria-labelledby="h-projets">
          <div className="cadre py-20 lg:py-32">
            <Intro id="projets" titre="Projets">Machine learning, web sémantique, agents : des projets de cours, de recherche et personnels.</Intro>
            <div className="mt-14 grid gap-x-20 gap-y-16 lg:grid-cols-2">{[...projets, sousBois].map((p) => <Projet key={p.id} p={p} />)}</div>
          </div>
        </section>

        <section aria-labelledby="h-encours" className="bg-rose">
          <div className="cadre py-16 lg:py-24">
            <h2 id="h-encours" className="font-titre text-[2.2rem] leading-tight lg:text-5xl">En cours</h2>
            <p className="mt-4 max-w-[42rem] text-lg leading-normal">Deux projets menés comme des missions de conseil, avec un client fictif et des sprints d'une semaine. J'ajouterai les résultats une fois mesurés.</p>
            <div className="mt-11 grid gap-x-20 gap-y-14 lg:grid-cols-2">{enCours.map((p) => <Projet key={p.id} p={p} />)}</div>
          </div>
        </section>

        <section id="formation" aria-labelledby="h-formation">
          <div className="cadre py-20 lg:py-28">
            <Intro id="formation" titre="Formation et langues" />
            <dl className="mt-12 space-y-9">
              {formation.etapes.map(([annees, titre, texte], i) => (
                <div key={annees} className="grid gap-x-14 gap-y-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                  <dt className="font-titre text-2xl leading-snug">{annees}</dt>
                  <dd {...ancre(formation, `t${i}`)}><strong className="block text-lg leading-snug">{titre}</strong>{texte}</dd>
                </div>
              ))}
              <div className="grid gap-x-14 gap-y-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <dt className="font-titre text-2xl leading-snug">Langues</dt>
                <dd {...ancre(formation, 'langues')}>{formation.langues}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="contact" aria-labelledby="h-contact" className="sombre bg-nuit text-papier">
          <div className="cadre py-24 lg:py-36">
            <h2 id="h-contact" className="max-w-[17em] font-titre text-[2.3rem] leading-[1.08] lg:text-[4rem]">Un stage en février 2027 ou un CDI après le diplôme ? Écrivez-moi.</h2>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={adresse ? ecrire : liens.linkedin} className="text-[clamp(1.1rem,4.9vw,2rem)] font-semibold break-words text-ambre underline decoration-2 underline-offset-8 hover:text-papier">{adresse || 'Me contacter sur LinkedIn'}</a>
              <Copier adresse={adresse} />
            </div>
            <p className="mt-9 flex flex-wrap gap-x-8 gap-y-2 font-medium">
              <a href={liens.cv} className="py-2 lien">Télécharger le CV</a>
              <a href={liens.linkedin} {...externe} className="py-2 lien">LinkedIn</a>
              <a href={liens.github} {...externe} className="py-2 lien">GitHub</a>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
