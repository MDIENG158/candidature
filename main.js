/* Adresse électronique reconstituée au chargement, pour éviter les robots. */
(function () {
  var liens = document.querySelectorAll('a[data-u][data-d]');
  for (var i = 0; i < liens.length; i++) {
    var a = liens[i], adresse = a.getAttribute('data-u') + '@' + a.getAttribute('data-d');
    a.href = 'mailto:' + adresse;
    a.removeAttribute('rel');
    if (a.hasAttribute('data-affiche')) a.textContent = adresse;
  }
})();

/* Recherche BM25 sur les passages de la page (éléments [data-p]). */
(function () {
  var formulaire = document.getElementById('formulaire');
  var champ = document.getElementById('requete');
  var sortie = document.getElementById('reponses');
  if (!formulaire || !champ || !sortie) return;

  var vides = ('a au aux avec ce ces dans de des du elle en et est il je la le les leur lui ma mais me mes mon ne ni nos notre nous on ou par pas pour qu que qui sa se ses son sur ta te tes ton tu un une vos votre vous y d l j n s t c qu sans plus fait faire avez vous deja deja jamais quoi comment est-ce tout tous').split(' ');
  var estVide = {};
  vides.forEach(function (m) { estVide[m] = true; });

  /* Quelques équivalences, pour qu'une question de recruteur trouve le bon vocabulaire. */
  var equivalences = {
    llm: ['ollama', 'llama3', 'rag', 'langage'],
    ia: ['rag', 'ollama', 'machine', 'learning', 'neurones'],
    genai: ['rag', 'ollama'],
    generative: ['rag', 'ollama'],
    sql: ['postgresql', 'pgsql', 'postgis'],
    postgres: ['postgresql'],
    base: ['postgresql', 'bases'],
    deploiement: ['docker', 'production', 'nginx', 'systemd', 'deployee'],
    deployer: ['docker', 'production', 'nginx', 'systemd', 'deployee'],
    deploye: ['docker', 'production', 'nginx', 'systemd', 'deployee'],
    mlops: ['mlflow', 'docker', 'fastapi'],
    api: ['fastapi', 'api'],
    test: ['tests', 'testes', 'validation'],
    qualite: ['tests', 'validation', 'rmse'],
    sig: ['qgis', 'geoserver', 'postgis', 'lidar'],
    geospatial: ['qgis', 'geoserver', 'postgis', 'lidar', 'gdal'],
    cartographie: ['qgis', 'geoserver', 'postgis'],
    performance: ['parallele', 'coeurs', 'gain'],
    parallelisation: ['parallele', 'coeurs'],
    deep: ['neurones', 'tensorflow', 'keras'],
    cloud: ['cloud', 'docker'],
    anglais: ['anglais', 'b2'],
    pipeline: ['pipeline', 'chaine'],
    etl: ['pipeline', 'fme', 'api'],
    utilisateurs: ['agents', 'collegues', 'equipe', 'programment'],
    autonomie: ['agents', 'collegues', 'programment'],
    reseaux: ['systemes', 'informatiques', 'nginx', 'apache', 'proxy']
  };

  var equivalencesNorm = {};
  function normaliser(mot) {
    var m = mot.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (m.length > 4 && /[sx]$/.test(m)) m = m.slice(0, -1);
    return m;
  }
  Object.keys(equivalences).forEach(function (k) { equivalencesNorm[normaliser(k)] = equivalences[k]; });
  function mots(texte) {
    return texte.match(/[\p{L}\p{N}]+/gu) || [];
  }
  function jetons(texte) {
    return mots(texte).map(normaliser).filter(function (m) { return m && !estVide[m]; });
  }

  /* Index des passages. */
  var passages = [];
  var noeuds = document.querySelectorAll('[data-p]');
  for (var i = 0; i < noeuds.length; i++) {
    var n = noeuds[i];
    if (!n.id) n.id = 'passage-' + (i + 1);
    var porteur = n.closest('[data-source]');
    var brut = n.textContent;
    if (n.classList.contains('puces')) {
      /* liste de compétences : on indexe les noms seuls, précédés du titre du groupe */
      var titre = n.parentNode.querySelector('h3');
      brut = (titre ? titre.textContent + '\u00a0: ' : '') + Array.prototype.map.call(n.querySelectorAll('button'), function (b) { return b.getAttribute('data-q'); }).join(', ');
    }
    var t = jetons(brut);
    var freq = {};
    t.forEach(function (m) { freq[m] = (freq[m] || 0) + 1; });
    passages.push({
      noeud: n,
      texte: brut.replace(/\s+/g, ' ').trim(),
      source: porteur ? porteur.getAttribute('data-source') : '',
      poids: n.classList.contains('puces') ? 0.5 : 1,
      longueur: t.length,
      freq: freq
    });
  }
  var moyenne = passages.reduce(function (s, p) { return s + p.longueur; }, 0) / Math.max(1, passages.length);
  var documents = {};
  passages.forEach(function (p) { Object.keys(p.freq).forEach(function (m) { documents[m] = (documents[m] || 0) + 1; }); });

  function idf(m) {
    var d = documents[m] || 0;
    return Math.log(1 + (passages.length - d + 0.5) / (d + 0.5));
  }

  function termes(requete) {
    var base = jetons(requete), tous = {};
    base.forEach(function (m) {
      tous[m] = 1;
      (equivalencesNorm[m] || []).forEach(function (e) { var n = normaliser(e); if (!tous[n]) tous[n] = 0.6; });
    });
    return tous;
  }

  function chercher(requete) {
    var q = termes(requete), k1 = 1.2, b = 0.75;
    return passages.map(function (p) {
      var score = 0;
      for (var m in q) {
        var f = p.freq[m];
        if (!f) continue;
        score += q[m] * idf(m) * (f * (k1 + 1)) / (f + k1 * (1 - b + b * p.longueur / moyenne));
      }
      return { p: p, score: score * p.poids };
    }).filter(function (r) { return r.score > 0; })
      .sort(function (a, c) { return c.score - a.score; })
      .slice(0, 5);
  }

  function echapper(s) {
    return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function surligner(texte, q) {
    return texte.replace(/[\p{L}\p{N}]+|[^\p{L}\p{N}]+/gu, function (morceau) {
      var n = normaliser(morceau);
      return q[n] !== undefined && !estVide[n] ? '<mark>' + echapper(morceau) + '</mark>' : echapper(morceau);
    });
  }

  function afficher(requete) {
    requete = requete.trim();
    var boutons = document.querySelectorAll('#suggestions button');
    for (var j = 0; j < boutons.length; j++) boutons[j].setAttribute('aria-pressed', boutons[j].getAttribute('data-q') === requete ? 'true' : 'false');
    if (!requete) { sortie.innerHTML = ''; return; }
    var resultats = chercher(requete), q = termes(requete);
    if (!resultats.length) {
      sortie.innerHTML = '<p class="bilan">Aucun passage de la page ne parle de «\u00a0' + echapper(requete) +
        '\u00a0». Essayez un outil (Docker, FastAPI, PostGIS) ou un thème (déploiement, tests, géospatial).</p>';
      return;
    }
    var html = '<p class="bilan">' + (resultats.length === 1 ? '1 passage trouvé' : resultats.length + ' passages trouvés') +
      ', du plus pertinent au moins pertinent.</p><ol>';
    resultats.forEach(function (r) {
      html += '<li><a class="passage" href="#' + r.p.noeud.id + '"><span class="source">' + echapper(r.p.source) +
        '</span><span class="extrait">' + surligner(r.p.texte, q) + '</span></a></li>';
    });
    sortie.innerHTML = html + '</ol>';
  }

  formulaire.addEventListener('submit', function (e) { e.preventDefault(); afficher(champ.value); });
  var minuterie;
  champ.addEventListener('input', function () {
    clearTimeout(minuterie);
    minuterie = setTimeout(function () { afficher(champ.value); }, 180);
  });
  document.getElementById('suggestions').addEventListener('click', function (e) {
    var bouton = e.target.closest('button[data-q]');
    if (!bouton) return;
    champ.value = bouton.getAttribute('data-q');
    afficher(champ.value);
  });

  /* Un clic sur un résultat surligne brièvement le passage dans la page. */
  sortie.addEventListener('click', function (e) {
    var lien = e.target.closest('a.passage');
    if (!lien) return;
    var cible = document.getElementById(lien.getAttribute('href').slice(1));
    if (!cible) return;
    var anciennes = document.querySelectorAll('.cible');
    for (var j = 0; j < anciennes.length; j++) anciennes[j].classList.remove('cible', 'efface');
    cible.classList.add('cible');
    if (!cible.hasAttribute('tabindex')) cible.setAttribute('tabindex', '-1');
    setTimeout(function () { cible.focus({ preventScroll: true }); cible.classList.add('efface'); }, 400);
  });

  /* Les boutons de compétences lancent la recherche et ramènent à ses résultats. */
  var boutonsCompetences = document.querySelectorAll('.competence[data-q]');
  for (var k = 0; k < boutonsCompetences.length; k++) {
    boutonsCompetences[k].addEventListener('click', function () {
      champ.value = this.getAttribute('data-q');
      afficher(champ.value);
      document.getElementById('recherche').scrollIntoView({ block: 'start' });
    });
  }
})();
