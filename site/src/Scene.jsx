import { useEffect, useRef, useState } from 'react';
import ordi from './images/scene-ordi.webp';
import mobile from './images/scene-mobile.webp';

/* L'image fixe est dans le HTML : elle suffit sans JavaScript, sans WebGL ou en mouvement réduit.
   La scène 3D se charge ensuite, quand la page est lisible, et vient par-dessus. */
export default function Scene() {
  const toile = useRef(null), place = useRef(null), scene = useRef(null);
  const [etat, setEtat] = useState('image');
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
    let annule = false, attente;
    const lancer = async () => {
      try {
        if (!document.createElement('canvas').getContext('webgl2')) return; /* inutile de télécharger la 3D */
        const { demarrer } = await import('./scene.js');
        if (annule) return;
        scene.current = demarrer(toile.current, place.current, { pret: () => setEtat('anime'), surFige: () => setEtat('fige'), abandon: () => setEtat('image') });
        toile.current.scene = scene.current;
      } catch { setEtat('image'); } /* rendu impossible : l'image reste */
    };
    /* une fois le texte et ses polices affichés, au premier moment libre */
    document.fonts.ready.then(() => { attente = setTimeout(() => (window.requestIdleCallback ?? setTimeout)(lancer), 250); });
    return () => { annule = true; clearTimeout(attente); scene.current?.arreter(); scene.current = null; };
  }, []);

  const basculer = () => { scene.current?.suspendre(!pause); setPause(!pause); };
  return (
    <>
      <div aria-hidden="true" className="scene">
        <picture>
          <source media="(width < 64rem)" srcSet={mobile} />
          <img src={ordi} alt="" width="1920" height="896" decoding="async" />
        </picture>
        <canvas ref={toile} className={etat !== 'image' ? 'opacity-100' : 'opacity-0'} />
        <div className="voile" />
        <div ref={place} className="place" />
      </div>
      {etat === 'anime' && (
        <button type="button" onClick={basculer} className="sans-impression absolute right-5 bottom-4 z-10 min-h-11 rounded-sm bg-nuit px-3 text-[.9375rem] font-medium text-papier underline-offset-4 hover:underline lg:right-10">
          {pause ? "Relancer l'animation" : "Mettre l'animation en pause"}
        </button>
      )}
    </>
  );
}
