/* La bonne page : 380 feuilles dans la pénombre, une seule éclairée. Chargé après le texte, voir Scene.jsx. */
import {
  ACESFilmicToneMapping, CanvasTexture, Color, DoubleSide, Fog, HemisphereLight, InstancedMesh, Mesh, MeshStandardMaterial,
  Object3D, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PointLight, Scene, SpotLight, SRGBColorSpace, WebGLRenderer,
} from 'three';

export const FEUILLES = 380;
const NUIT = '#1c0609', ANGLE = 38, RECUL = 10.5;

const hasard = (g) => () => (g = (g * 48271) % 2147483647) / 2147483647;

function dessinerPage(surlignee) {
  const toile = Object.assign(document.createElement('canvas'), { width: 512, height: 724 }), c = toile.getContext('2d'), al = hasard(7);
  c.fillStyle = '#fff4ea'; c.fillRect(0, 0, 512, 724);
  c.fillStyle = '#8d6a66'; c.fillRect(56, 62, 230, 20);
  for (let i = 0; i < 23; i++) {
    if (i % 6 === 5) continue;
    const y = 122 + i * 23, l = i % 6 === 4 ? 180 + al() * 90 : 360 + al() * 40, forte = surlignee && (i === 8 || i === 9);
    if (forte) { c.fillStyle = '#ff9d3c'; c.fillRect(48, y - 7, l + 16, 22); }
    c.fillStyle = forte ? '#3a1012' : '#bfa49d'; c.fillRect(56, y, l, 8);
  }
  return Object.assign(new CanvasTexture(toile), { colorSpace: SRGBColorSpace, anisotropy: 4 });
}

export function demarrer(toile, place, { pret, surFige, abandon }) {
  const petit = () => toile.clientWidth < 800;
  const rendu = new WebGLRenderer({ canvas: toile, antialias: true, powerPreference: 'low-power' });
  let densite = Math.min(devicePixelRatio, petit() ? 1.5 : 1.75);
  rendu.toneMapping = ACESFilmicToneMapping; rendu.toneMappingExposure = 1.15;
  rendu.shadowMap.enabled = !petit(); rendu.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  scene.background = new Color(NUIT); scene.fog = new Fog(NUIT, 9, 30);
  const camera = new PerspectiveCamera(ANGLE, 1, 0.1, 60);
  camera.position.z = RECUL;

  const forme = new PlaneGeometry(1, 1.414, 8, 8), p = forme.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, 0.16 * p.getX(i) ** 2 + 0.1 * Math.sin(p.getY(i) * 2.4 + p.getX(i)));
  forme.computeVertexNormals();

  const lot = new InstancedMesh(forme, new MeshStandardMaterial({ map: dessinerPage(false), side: DoubleSide, roughness: 0.9 }), FEUILLES - 1);
  lot.castShadow = lot.receiveShadow = true; lot.frustumCulled = false;
  const claire = dessinerPage(true);
  const bonne = new Mesh(forme, new MeshStandardMaterial({ map: claire, side: DoubleSide, roughness: 0.8, emissive: '#ffd2a0', emissiveMap: claire, emissiveIntensity: 0.42 }));
  bonne.castShadow = true;
  const projecteur = new SpotLight('#ffc58a', 420, 40, 0.5, 0.9, 1.7);
  projecteur.castShadow = true; projecteur.shadow.mapSize.set(1024, 1024); projecteur.shadow.bias = -0.0008;
  const lueur = new PointLight('#ff9550', 26, 9, 1.8);
  scene.add(lot, bonne, new HemisphereLight('#7a2a2a', NUIT, 1.1), projecteur, projecteur.target, lueur);

  /* Chaque feuille est tirée dans le cadre : elles sont toutes à l'image, la plupart au loin et dans l'ombre. */
  const al = hasard(11);
  const feuilles = Array.from({ length: FEUILLES - 1 }, () => ({
    u: (al() * 2 - 1) * 0.94, v: (al() * 2 - 1) * 0.94, z: 1 - al() ** 0.8 * 17, recul: 9 + al() * 8,
    rx: al() * 6, ry: al() * 6, rz: al() * 6, vit: 0.25 + al() * 0.5, ph: al() * 6, e: 0.62 + al() * 0.4,
  }));
  const tan = Math.tan((ANGLE / 2) * Math.PI / 180), o = new Object3D();
  let ratio = 1, bu = 0, bv = 0, lu = 0, lv = 0;

  function cadrer() {
    const w = toile.clientWidth, h = toile.clientHeight, t = toile.getBoundingClientRect(), r = place.getBoundingClientRect();
    if (!w || !h) return;
    rendu.setPixelRatio(densite); rendu.setSize(w, h, false);
    ratio = w / h; camera.aspect = ratio; camera.updateProjectionMatrix();
    /* la page éclairée se pose exactement sur l'emplacement réservé par la mise en page */
    bu = ((r.left - t.left + r.width / 2) / w) * 2 - 1; bv = 1 - ((r.top - t.top + r.height / 2) / h) * 2;
    lu = r.width / w; lv = r.height / h;
    bonne.position.set(bu * tan * RECUL * ratio, bv * tan * RECUL, 0);
    bonne.scale.setScalar((lv * 2 * tan * RECUL) / 1.5);
    projecteur.position.set(bonne.position.x + 2.5, 9, 7); projecteur.target.position.copy(bonne.position);
    lueur.position.set(bonne.position.x - 0.4, bonne.position.y + 0.2, 2.1);
  }

  let sx = 0, sy = 0, cx = 0, cy = 0;
  function dessiner(t) {
    for (let i = 0; i < lot.count; i++) {
      const f = feuilles[i], u = f.u + Math.sin(t * 0.16 * f.vit + f.ph) * 0.05, v = f.v + Math.cos(t * 0.13 * f.vit + f.ph) * 0.05;
      /* rien de proche devant le texte ni devant la bonne page */
      const surTexte = ratio > 1.15 ? f.u < (f.v > 0.1 ? 0.34 : 0.12) : f.v > bv + lv * 1.05;
      const surPage = Math.abs(f.u - bu) < lu * 1.1 && Math.abs(f.v - bv) < lv * 1.1;
      const z = surTexte && f.z > -6 ? -f.recul : surPage && f.z > -2.5 ? -3 - f.recul / 3 : f.z;
      o.position.set(u * tan * (RECUL - z) * ratio, v * tan * (RECUL - z), z);
      o.rotation.set(f.rx + t * 0.1 * f.vit, f.ry + t * 0.13 * f.vit, f.rz + t * 0.05);
      o.scale.setScalar(f.e); o.updateMatrix(); lot.setMatrixAt(i, o.matrix);
    }
    lot.instanceMatrix.needsUpdate = true;
    bonne.rotation.set(-0.1 + Math.sin(t * 0.5) * 0.03, -0.26 + Math.sin(t * 0.4) * 0.06, 0.07);
    cx += (sx - cx) * 0.04; cy += (sy - cy) * 0.04;
    camera.position.x = cx * 0.35; camera.position.y = cy * 0.2; camera.lookAt(0, 0, -1);
    rendu.render(scene, camera);
  }

  /* Allège par paliers si les images arrivent trop lentement, puis se fige. */
  const paliers = [
    () => { densite = 1; rendu.shadowMap.enabled = false; projecteur.castShadow = false; lot.material.needsUpdate = bonne.material.needsUpdate = true; cadrer(); },
    () => { lot.count = 190; densite = 0.75; cadrer(); },
    () => figer(),
  ];
  if (petit()) lot.count = 190;

  let temps = 8, dernier = 0, images = 0, cumul = 0, visible = true, pause = false, fige = false, tourne = false, fini = false;
  function image(n) {
    if (!tourne) return;
    const dt = n - dernier; dernier = n;
    temps += Math.min(dt, 60) / 1000;
    dessiner(temps);
    /* mesure par tranches de 0,7 s, sans les premières images qui compilent la scène */
    if (++images <= 3) return;
    cumul += dt;
    if (cumul < 700) return;
    const moyenne = cumul / (images - 3); images = 3; cumul = 0;
    if (moyenne > 90) figer(); else if (moyenne > 30) paliers.shift()?.();
  }
  function figer() { fige = true; regler(); surFige(); }
  function regler() {
    const doit = visible && !pause && !fige && !fini && document.visibilityState === 'visible';
    if (doit === tourne) return;
    tourne = doit; dernier = performance.now(); images = cumul = 0;
    rendu.setAnimationLoop(doit ? image : null);
  }
  const souris = (e) => { sx = (e.clientX / innerWidth) * 2 - 1; sy = 1 - (e.clientY / innerHeight) * 2; };
  const taille = new ResizeObserver(() => { cadrer(); dessiner(temps); });
  const vue = new IntersectionObserver(([e]) => { visible = e.isIntersecting; regler(); });
  const perdu = (e) => { e.preventDefault(); arreter(); abandon(); };

  function arreter() {
    if (fini) return;
    fini = true; regler(); rendu.setAnimationLoop(null);
    taille.disconnect(); vue.disconnect();
    removeEventListener('pointermove', souris); document.removeEventListener('visibilitychange', regler);
    toile.removeEventListener('webglcontextlost', perdu);
    rendu.dispose();
  }

  cadrer(); dessiner(temps); pret();
  taille.observe(toile); taille.observe(place); vue.observe(toile);
  addEventListener('pointermove', souris, { passive: true }); document.addEventListener('visibilitychange', regler);
  toile.addEventListener('webglcontextlost', perdu);
  regler();
  const photo = (qualite) => { dessiner(8); return toile.toDataURL('image/webp', qualite); };
  return { arreter, photo, aller: (t) => { temps = t; dessiner(t); }, suspendre: (v) => { pause = v; regler(); }, etat: () => ({ tourne, fige, feuilles: lot.count + 1, densite, paliers: 3 - paliers.length }) };
}
