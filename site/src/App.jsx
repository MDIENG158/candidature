import { useEffect, useState } from 'react';
import { autresMissions, enCours, experiences, formation, liens, projets, sousBois } from './contenu.js';
import Flux from './Flux.jsx';
import { flux } from './flux.js';
import { FOND, PLEIN } from './teintes.js';
import Preuves from './Preuves.jsx';

const ancre = (b, k) => ({ id: `${b.id}-${k}` });
const externe = { rel: 'noopener noreferrer' };

function Outils({ bloc, className = '' }) {
  return <p {...ancre(bloc, 'outils')} className={`text-[.9375rem] leading-normal text-gris ${className}`}>{bloc.outils.join(', ')}</p>;
}

function Details({ bloc, titre }) {
  return (
    <details className="group mt-3">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold hover:text-bleu">
        <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 transition-transform group-open:rotate-45"><path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="2" /></svg>
        {titre}
      </summary>
      <ul className="mt-1 max-w-[42rem] list-disc space-y-2 pb-2 pl-5 marker:text-bleu">
        {bloc.details.map((t, i) => <li key={i} {...ancre(bloc, `d${i}`)}>{t}</li>)}
      </ul>
    </details>
  );
}

function Mesure({ legende, unite, valeurs, teinte }) {
  const max = Math.max(...valeurs.map(([, v]) => v));
  return (
    <figure className="mt-5">
      <figcaption className="text-[.9375rem] text-gris">{legende}</figcaption>
      <dl className="mt-2 space-y-1.5">
        {valeurs.map(([nom, v], i) => (
          <div key={nom} className="grid grid-cols-[3.5rem_minmax(0,1fr)_3rem] items-center gap-3 text-[.9375rem]">
            <dt>{nom}</dt>
            <dd className="order-3 font-bold tabular-nums">{v} {unite}</dd>
            <svg aria-hidden="true" className="h-4 w-full"><rect width={`${(v / max) * 100}%`} height="100%" className={i ? FOND[teinte] : 'fill-filet'} /></svg>
          </div>
        ))}
      </dl>
    </figure>
  );
}

/* Un carré = un élément traité. Même échelle pour toutes les réalisations. */
function Volume({ n, texte, teinte }) {
  const grille = (cols, classe) => {
    let d = '';
    for (let i = 0; i < n; i++) d += `M${(i % cols) * 8} ${Math.floor(i / cols) * 8}h6v6h-6z`;
    const large = cols * 8 - 2;
    return <svg aria-hidden="true" viewBox={`0 0 ${large} ${Math.ceil(n / cols) * 8 - 2}`} width={large} className={`h-auto max-w-full ${FOND[teinte]} ${classe}`}><path d={d} /></svg>;
  };
  return (
    <figure className="mt-6">
      {grille(n > 100 ? 102 : 40, 'max-lg:hidden')}
      {grille(42, 'lg:hidden')}
      <figcaption className="mt-2 text-[.9375rem] text-gris">{texte}, un carré chacun</figcaption>
    </figure>
  );
}

const teinteDe = (id) => flux.find((f) => f.id === id).teinte;

function Experience({ e }) {
  const teinte = teinteDe(e.id);
  return (
    <article className="border-t border-encre py-9 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
      <div>
        <h3 {...ancre(e, 'titre')} className="text-[1.4rem] leading-tight font-bold">{e.titre}</h3>
        <Outils bloc={e} className="mt-3 max-lg:hidden" />
      </div>
      <div className="mt-5 lg:mt-0">
        <div className="grid sm:grid-cols-2">
          <div className="border border-filet p-5 max-sm:border-b-0 sm:border-r-0">
            <p className="font-semibold text-gris">Avant</p>
            <p {...ancre(e, 'avant')} className="mt-1">{e.avant}</p>
          </div>
          <div className={`p-5 ${PLEIN[teinte]}`}>
            <p className="font-semibold">Après</p>
            <p {...ancre(e, 'apres')} className="mt-1">{e.apres}</p>
          </div>
        </div>
        <Volume {...e.volume} teinte={teinte} />
        {e.mesure && <Mesure {...e.mesure} teinte={teinte} />}
        <Details bloc={e} titre="Comment je l'ai fait" />
        <p className="text-[.9375rem] leading-normal text-gris lg:hidden">{e.outils.join(', ')}</p>
      </div>
    </article>
  );
}

function Projet({ p }) {
  return (
    <article className="grid gap-x-14 gap-y-2 border-t border-filet py-7 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
      <div>
        <h3 {...ancre(p, 'titre')} className="text-xl leading-snug font-bold">{p.titre}</h3>
        {p.cadre && <p className="mt-1 text-[.9375rem] text-gris">{p.cadre}</p>}
      </div>
      <div className="max-w-[42rem]">
        {p.textes.map((t, i) => <p key={i} {...ancre(p, `t${i}`)} className="mb-2">{t}</p>)}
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
      <h2 id={`h-${id}`} className="text-4xl leading-none font-extrabold tracking-tight lg:text-5xl">{titre}</h2>
      {intro && <p className="mt-4 mb-10 max-w-[44rem] text-lg leading-normal">{intro}</p>}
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
      <header className="sombre sans-impression bg-bleu text-papier md:sticky md:top-0 md:z-10">
        <div className="cadre flex flex-wrap items-center justify-between gap-x-8 pt-3 md:pb-3">
          <a href="#contenu" className="py-2 font-bold">Mohamed DIENG</a>
          <nav aria-label="Navigation principale" className="flex flex-wrap gap-x-4 text-[.9375rem] font-medium max-md:order-3 max-md:w-full max-md:justify-between md:ml-auto md:gap-x-7">
            {NAV.map(([id, nom]) => <a key={id} href={`#${id}`} className="py-2.5 underline-offset-4 hover:underline">{nom}</a>)}
          </nav>
          <a href={liens.cv} className="border border-papier px-4 py-2 text-[.9375rem] font-semibold hover:bg-papier hover:text-encre">Télécharger le CV</a>
        </div>
      </header>

      <main id="contenu">
        <div className="sombre bg-bleu text-papier">
          <div className="cadre pt-8 pb-12 lg:pt-8 lg:pb-14">
            <h1 className="text-[clamp(2.6rem,8.4vw,7.25rem)] leading-[.95] font-extrabold tracking-tight">Mohamed DIENG</h1>
            <div className="mt-5 grid gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:mt-7">
              <div>
                <p className="max-w-[34rem] text-xl leading-snug font-semibold lg:text-2xl lg:leading-snug">Ingénieur data en formation. Je transforme des données brutes en outils que des équipes utilisent.</p>
              </div>
              <div>
                <p><strong>Stage de fin d'études</strong> de six mois dès février 2027, puis <strong>CDI</strong> après mon diplôme de l'UTC Compiègne. Partout en France.</p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 font-semibold">
                  <a href={ecrire} className="border border-papier bg-papier px-5 py-3 text-encre hover:border-soleil hover:bg-soleil">Écrire un e-mail</a>
                  <a href={liens.linkedin} {...externe} className="py-2 underline underline-offset-4 hover:text-soleil">LinkedIn</a>
                  <a href={liens.github} {...externe} className="py-2 underline underline-offset-4 hover:text-soleil">GitHub</a>
                </div>
              </div>
            </div>
            <div className="mt-10"><Flux /></div>
          </div>
        </div>

        <Section id="experiences" titre="Expériences"
          intro={<><strong>Stage ingénieur SIG et données</strong>, Parc naturel régional Oise-Pays de France, février à juillet 2026. Quatre jeux de données, et ce qui a changé pour les équipes.</>}>
          {experiences.map((e) => <Experience key={e.id} e={e} />)}
          <div className="border-t border-encre pt-9 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
            <h3 className="text-[1.4rem] leading-tight font-bold">Aussi pendant ce stage</h3>
            <div className="mt-4 max-w-[42rem] lg:mt-0">
              <ul className="list-disc space-y-2 pl-5 marker:text-bleu">
                {autresMissions.textes.map((t, i) => <li key={i} {...ancre(autresMissions, `t${i}`)}>{t}</li>)}
              </ul>
              <p className="mt-5 font-semibold">Le code du stage appartient au Parc. Je peux en faire une démonstration en entretien.</p>
            </div>
          </div>
        </Section>

        <section id="competences" aria-labelledby="h-competences" className="border-y border-encre">
          <div className="cadre py-16 lg:py-24">
            <h2 id="h-competences" className="text-4xl leading-none font-extrabold tracking-tight lg:text-5xl">Compétences, preuves à l'appui</h2>
            <p className="mt-4 mb-10 max-w-[44rem] text-lg leading-normal">Choisissez une compétence : la page vous montre où et comment je l'ai utilisée. Le nombre indique dans combien de contextes elle apparaît.</p>
            <Preuves />
          </div>
        </section>

        <Section id="projets" titre="Projets" intro="Machine learning, web sémantique, agents : des projets de cours, de recherche et personnels.">
          {[...projets, sousBois].map((p) => <Projet key={p.id} p={p} />)}
          <h3 className="mt-14 text-3xl font-bold">En cours</h3>
          <p className="mt-3 mb-7 max-w-[42rem]">Deux projets menés comme des missions de conseil, avec un client fictif et des sprints d'une semaine. J'ajouterai les résultats une fois mesurés.</p>
          {enCours.map((p) => <Projet key={p.id} p={p} />)}
        </Section>

        <Section id="formation" titre="Formation et langues">
          <ol className="mt-10">
            {formation.etapes.map(([annees, titre, texte], i) => (
              <li key={annees} className="grid gap-x-14 gap-y-1 border-t border-filet py-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
                <span className="text-xl font-bold">{annees}</span>
                <span {...ancre(formation, `t${i}`)} className="max-w-[42rem]"><strong className="block">{titre}</strong>{texte}</span>
              </li>
            ))}
            <li className="grid gap-x-14 gap-y-1 border-t border-filet pt-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
              <span className="text-xl font-bold">Langues</span>
              <span {...ancre(formation, 'langues')}>{formation.langues}</span>
            </li>
          </ol>
        </Section>

        <section id="contact" aria-labelledby="h-contact" className="sombre bg-encre text-papier">
          <div className="cadre py-20 lg:py-28">
            <h2 id="h-contact" className="max-w-[20em] text-3xl leading-tight font-extrabold tracking-tight lg:text-5xl lg:leading-[1.08]">Un stage en février 2027 ou un CDI après le diplôme ? Écrivez-moi.</h2>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={adresse ? ecrire : liens.linkedin} className="text-[clamp(1.1rem,4.6vw,1.9rem)] font-bold break-words underline decoration-2 underline-offset-8 hover:text-soleil">{adresse || 'Me contacter sur LinkedIn'}</a>
              <Copier adresse={adresse} />
            </div>
            <p className="mt-9 flex flex-wrap gap-x-8 gap-y-2 font-medium">
              <a href={liens.cv} className="py-2 underline underline-offset-4 hover:text-soleil">Télécharger le CV</a>
              <a href={liens.linkedin} {...externe} className="py-2 underline underline-offset-4 hover:text-soleil">LinkedIn</a>
              <a href={liens.github} {...externe} className="py-2 underline underline-offset-4 hover:text-soleil">GitHub</a>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
