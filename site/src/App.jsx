import { useEffect, useState } from 'react';
import { autresMissions, enCours, experiences, formation, liens, projets, sousBois } from './contenu.js';
import Matrice from './Matrice.jsx';
import Preuves from './Preuves.jsx';

const ancre = (b, k) => ({ id: `${b.id}-${k}` });
const externe = { rel: 'noopener noreferrer' };

function Outils({ bloc, className = '' }) {
  return <p {...ancre(bloc, 'outils')} className={`text-[.9375rem] leading-normal text-gris ${className}`}>{bloc.outils.join(', ')}</p>;
}

function Details({ bloc, titre }) {
  return (
    <details className="group mt-3">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold underline-offset-4 hover:underline">
        <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 transition-transform group-open:rotate-45"><path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="2" /></svg>
        {titre}
      </summary>
      <ul className="mt-1 max-w-[42rem] list-disc space-y-2 pb-2 pl-5 marker:text-encre">
        {bloc.details.map((t, i) => <li key={i} {...ancre(bloc, `d${i}`)}>{t}</li>)}
      </ul>
    </details>
  );
}

/* Deux barres à la même échelle, depuis zéro. */
function Mesure({ legende, unite, valeurs }) {
  const max = Math.max(...valeurs.map(([, v]) => v));
  return (
    <figure className="mt-10">
      <figcaption className="font-semibold">{legende}</figcaption>
      <dl className="mt-3 space-y-1.5">
        {valeurs.map(([nom, v], i) => (
          <div key={nom} className={`relative isolate flex h-14 items-center gap-3 lg:h-16 ${i ? 'pl-[16.5%]' : 'pl-4'}`}>
            <dt className="font-semibold">{nom}</dt>
            <dd className="font-titre text-3xl font-extrabold tabular-nums">
              {v} {unite}
              <svg aria-hidden="true" className="absolute inset-0 -z-10 size-full"><rect width={`${(v / max) * 100}%`} height="100%" className={i ? 'fill-encre' : 'fill-filet'} /></svg>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

/* Un carré = un élément traité, même échelle partout. La hauteur de chaque pile est donc comparable. */
function Piles() {
  const piles = (cols) => experiences.map(({ id, volume: { n, texte } }) => {
    let d = '';
    for (let i = 0; i < n; i++) d += `M${(i % cols) * 8} ${-Math.floor(i / cols) * 8 - 6}h6v6h-6z`;
    const rangs = Math.ceil(n / cols), large = cols * 8 - 2;
    const [nombre, reste] = texte.match(/^(.*\d)\s(.*)$/).slice(1);
    return (
      <a key={id} href={`#${id}-titre`} className="group flex flex-col justify-end">
        <svg aria-hidden="true" viewBox={`0 ${-rangs * 8 + 2} ${large} ${rangs * 8 - 2}`} className="h-auto w-full fill-encre group-hover:fill-rouge"><path d={d} /></svg>
        <span className="mt-3 block font-titre text-2xl leading-none font-extrabold lg:text-4xl">{nombre}</span>
        <span className="mt-1.5 block leading-snug underline-offset-4 group-hover:underline lg:min-h-12">{reste}</span>
      </a>
    );
  });
  return (
    <figure className="mb-20 lg:mb-28">
      <div className="grid grid-cols-4 items-end gap-x-10 max-lg:hidden">{piles(34)}</div>
      <div className="grid gap-y-8 lg:hidden">{piles(42)}</div>
      <figcaption className="mt-4 text-[.9375rem] text-gris">Un carré par élément traité, même échelle pour les quatre réalisations.</figcaption>
    </figure>
  );
}

function Experience({ e }) {
  return (
    <article className="mb-20 lg:mb-28">
      <h3 {...ancre(e, 'titre')} className="max-w-[24em] text-[1.6rem] leading-[1.12] lg:text-[2.35rem]">{e.titre}</h3>
      <div className="mt-6 grid lg:mt-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="bg-brume p-5 lg:p-8">
          <p className="font-bold">Avant</p>
          <p {...ancre(e, 'avant')} className="mt-2">{e.avant}</p>
        </div>
        <div className="bg-safran p-5 lg:p-8">
          <p className="font-bold">Après</p>
          <p {...ancre(e, 'apres')} className="mt-2 max-w-[36rem] text-xl text-pretty leading-normal font-semibold lg:text-2xl lg:leading-snug">{e.apres}</p>
        </div>
      </div>
      {e.mesure && <Mesure {...e.mesure} />}
      <div className="mt-4 grid gap-x-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Outils bloc={e} className="mt-3 lg:mt-[1.4rem]" />
        <Details bloc={e} titre="Comment je l'ai fait" />
      </div>
    </article>
  );
}

function Projet({ p, encours }) {
  return (
    <article>
      <div aria-hidden="true" className={`h-3 ${encours ? 'border-2 border-encre' : 'bg-rouge'}`} />
      <h3 {...ancre(p, 'titre')} className="mt-4 text-[1.4rem] leading-tight">{p.titre}</h3>
      {p.cadre && <p className="mt-1.5 text-gris">{p.cadre}</p>}
      <div className="mt-3">
        {p.textes.map((t, i) => <p key={i} {...ancre(p, `t${i}`)} className="mb-2.5">{t}</p>)}
        <Outils bloc={p} />
        {p.lien && <p className="mt-2"><a href={p.lien} {...externe} className="inline-block py-1 font-semibold lien">Voir le code sur GitHub</a></p>}
        {p.details && <Details bloc={p} titre="Comment nous l'avons fait" />}
      </div>
    </article>
  );
}

function Section({ id, titre, intro, children }) {
  return (
    <section id={id} aria-labelledby={`h-${id}`} className="cadre py-16 lg:py-24">
      <h2 id={`h-${id}`} className="text-[2.1rem] leading-none tracking-tight break-words lg:text-6xl">{titre}</h2>
      {intro && <p className="mt-5 mb-12 max-w-[44rem] text-lg leading-normal">{intro}</p>}
      {children}
    </section>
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
      <a href="#contenu" className="sr-only z-20 bg-encre px-4 py-3 text-papier focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Aller au contenu</a>
      <header className="fond-safran sans-impression bg-safran md:sticky md:top-0 md:z-10">
        <div className="cadre flex flex-wrap items-center justify-between gap-x-8 pt-3 md:pb-3">
          <a href="#contenu" className="py-2 font-bold">Portfolio data</a>
          <nav aria-label="Navigation principale" className="flex flex-wrap gap-x-4 text-[.9375rem] font-medium max-md:order-3 max-md:w-full max-md:justify-between md:ml-auto md:gap-x-7">
            {NAV.map(([id, nom]) => <a key={id} href={`#${id}`} className="py-2.5 underline-offset-4 hover:underline">{nom}</a>)}
          </nav>
          <a href={liens.cv} className="border-2 border-encre px-4 py-1.5 text-[.9375rem] font-semibold hover:bg-encre hover:text-safran">Télécharger le CV</a>
        </div>
      </header>

      <main id="contenu">
        <div className="fond-safran bg-safran">
          <div className="cadre pt-5 pb-10 lg:pt-4 lg:pb-12">
            <div className="grid items-end gap-x-14 gap-y-5 lg:grid-cols-[minmax(0,1fr)_25rem]">
              <div>
                <h1 className="text-[clamp(2.05rem,10.4vw,4rem)] leading-[.95] tracking-[-.02em] lg:text-[clamp(4rem,5.55vw,5.2rem)]">Mohamed <span className="whitespace-nowrap">DIENG</span></h1>
                <p className="mt-4 max-w-[36rem] text-lg leading-snug font-semibold lg:text-[1.35rem] lg:leading-snug">Ingénieur data en formation. Je transforme des données brutes en outils que des équipes utilisent.</p>
              </div>
              <div>
                <p className="leading-normal"><strong>Stage de fin d'études</strong> de six mois dès février 2027, puis <strong>CDI</strong> après mon diplôme de l'UTC Compiègne. Partout en France.</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-semibold">
                  <a href={ecrire} className="bg-encre px-5 py-3 text-papier hover:bg-rouge">Écrire un e-mail</a>
                  <a href={liens.linkedin} {...externe} className="py-2 lien">LinkedIn</a>
                  <a href={liens.github} {...externe} className="py-2 lien">GitHub</a>
                </div>
              </div>
            </div>
            <div className="mt-6 lg:mt-3"><Matrice /></div>
          </div>
        </div>

        <Section id="experiences" titre="Expériences"
          intro={<><strong>Stage ingénieur SIG et données</strong>, Parc naturel régional Oise-Pays de France, février à juillet 2026. Quatre jeux de données, et ce qui a changé pour les équipes.</>}>
          <Piles />
          {experiences.map((e) => <Experience key={e.id} e={e} />)}
          <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <h3 className="text-[1.6rem] leading-tight">Aussi pendant ce stage</h3>
            <div className="mt-4 max-w-[42rem] lg:mt-0">
              <ul className="list-disc space-y-2 pl-5 marker:text-encre">
                {autresMissions.textes.map((t, i) => <li key={i} {...ancre(autresMissions, `t${i}`)}>{t}</li>)}
              </ul>
              <p className="mt-5 font-semibold">Le code du stage appartient au Parc. Je peux en faire une démonstration en entretien.</p>
            </div>
          </div>
        </Section>

        <section id="competences" aria-labelledby="h-competences" className="bg-brume">
          <div className="cadre py-16 lg:py-24">
            <h2 id="h-competences" className="text-[2.1rem] leading-none tracking-tight break-words lg:text-6xl">Compétences, preuves à l'appui</h2>
            <p className="mt-5 mb-12 max-w-[44rem] text-lg leading-normal">Choisissez une compétence : la page vous montre où et comment je l'ai utilisée. Chaque carré est un contexte où elle apparaît.</p>
            <Preuves />
          </div>
        </section>

        <Section id="projets" titre="Projets" intro="Machine learning, web sémantique, agents : des projets de cours, de recherche et personnels.">
          <div className="grid gap-x-14 gap-y-14 lg:grid-cols-2">{[...projets, sousBois].map((p) => <Projet key={p.id} p={p} />)}</div>
          <h3 className="mt-20 text-3xl">En cours</h3>
          <p className="mt-3 max-w-[42rem]">Deux projets menés comme des missions de conseil, avec un client fictif et des sprints d'une semaine. J'ajouterai les résultats une fois mesurés.</p>
          <div className="mt-10 grid gap-x-14 gap-y-14 lg:grid-cols-2">{enCours.map((p) => <Projet key={p.id} p={p} encours />)}</div>
        </Section>

        <Section id="formation" titre="Formation et langues">
          <ol className="mt-10">
            {formation.etapes.map(([annees, titre, texte], i) => (
              <li key={annees} className="grid gap-x-14 gap-y-1 border-t border-filet py-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
                <span className="font-titre text-xl font-bold">{annees}</span>
                <span {...ancre(formation, `t${i}`)} className="max-w-[42rem]"><strong className="block">{titre}</strong>{texte}</span>
              </li>
            ))}
            <li className="grid gap-x-14 gap-y-1 border-t border-filet pt-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
              <span className="font-titre text-xl font-bold">Langues</span>
              <span {...ancre(formation, 'langues')}>{formation.langues}</span>
            </li>
          </ol>
        </Section>

        <section id="contact" aria-labelledby="h-contact" className="sombre bg-encre text-papier">
          <div className="cadre py-20 lg:py-28">
            <h2 id="h-contact" className="max-w-[20em] text-[1.9rem] leading-tight tracking-tight text-safran lg:text-5xl lg:leading-[1.1]">Un stage en février 2027 ou un CDI après le diplôme ? Écrivez-moi.</h2>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={adresse ? ecrire : liens.linkedin} className="text-[clamp(1.1rem,4.6vw,1.9rem)] font-bold break-words underline decoration-2 underline-offset-8 hover:text-safran">{adresse || 'Me contacter sur LinkedIn'}</a>
              <Copier adresse={adresse} />
            </div>
            <p className="mt-9 flex flex-wrap gap-x-8 gap-y-2 font-medium">
              <a href={liens.cv} className="py-2 underline underline-offset-4 hover:text-safran">Télécharger le CV</a>
              <a href={liens.linkedin} {...externe} className="py-2 underline underline-offset-4 hover:text-safran">LinkedIn</a>
              <a href={liens.github} {...externe} className="py-2 underline underline-offset-4 hover:text-safran">GitHub</a>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
