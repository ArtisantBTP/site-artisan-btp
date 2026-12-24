/* ==========================================================================
   ANIMATION D'ACCUEIL (version simple) — affichée seulement si l'appareil ne
   peut pas afficher la scène 3D de js/hero-3d.js.
   Pour changer les durées ou les textes : modifier ETAPES (durées en secondes).
   ========================================================================== */
window.heroAnim2D = () => {
  const zone = document.getElementById('heroScene');
  if (!zone) return;

  const ETAPES = [
    { nom: 'Pose de BA13',        duree: 2.6 },
    { nom: 'Peinture',            duree: 4.2 },
    { nom: 'Carrelage',           duree: 2.4 },
    { nom: 'Électricité',         duree: 1.6 },
    { nom: 'Livré clé en main',   duree: 5.0 }
  ];
  const FONDU = 0.8; // retour au chantier brut avant de recommencer

  /* ---- Dessin ---- */
  let montants = '', plaques = '', peinture = '', carreaux = '';
  for (let x = 60; x <= 540; x += 40) montants += `<path d="M${x} 40V340"/>`;
  for (let i = 0; i < 4; i++) plaques += `<g class="p"><rect x="${60 + i * 120}" y="40" width="120" height="300" fill="#d9dee8" stroke="#aeb7c8" stroke-width="1.5"/><path d="M${72 + i * 120} 70h96M${72 + i * 120} 190h96M${72 + i * 120} 310h96" stroke="#aeb7c8" stroke-width="3" stroke-linecap="round" stroke-dasharray="0 24"/></g>`;
  for (let i = 0; i < 6; i++) peinture += `<rect class="s" x="${60 + i * 80}" y="40" width="80.5" height="0"/>`;
  const px = (c, v) => (60 - 50 * v) + (480 + 100 * v) * c / 8;
  const V = [0, .24, .56, 1];
  for (let l = 0; l < 3; l++) for (let c = 0; c < 8; c++) {
    const a = V[l], b = V[l + 1];
    carreaux += `<polygon class="c" fill="${(l + c) % 2 ? '#ffffff' : '#c9d6ee'}" stroke="#93a3c4" points="${px(c, a)},${340 + 90 * a} ${px(c + 1, a)},${340 + 90 * a} ${px(c + 1, b)},${340 + 90 * b} ${px(c, b)},${340 + 90 * b}"/>`;
  }
  zone.innerHTML = `
  <svg viewBox="0 0 600 440" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="haLueur" cx="50%" cy="0%" r="100%"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
      <clipPath id="haPiece"><path d="M60 40H540V340L590 430H10L60 340Z"/></clipPath>
    </defs>
    <g clip-path="url(#haPiece)">
      <rect x="60" y="40" width="480" height="300" fill="#16266f"/>
      <g stroke="#7BA7E0" stroke-width="5" opacity=".75">${montants}<path d="M60 42H540M60 338H540M60 190H540"/></g>
      <polygon points="60,340 540,340 590,430 10,430" fill="#626b80"/>
      <g>${plaques}</g>
      <g fill="#f3d9b1">${peinture}</g>
      <g>${carreaux}</g>
      <path d="M60 340H540" stroke="#fff" stroke-width="4"/>
      <path id="haCone" d="M284 128L150 430H450L316 128Z" fill="url(#haLueur)"/>
      <g id="haMeubles">
        <g class="m"><rect x="392" y="88" width="104" height="112" rx="3" fill="#fff"/><path d="M400 96h40v44h-40zM448 96h40v44h-40zM400 148h40v44h-40zM448 148h40v44h-40z" fill="#a9d2f7"/></g>
        <g class="m"><rect x="108" y="100" width="84" height="66" fill="#fff" stroke="#0D1B5E" stroke-width="5"/><path d="M114 160l22-28 14 16 12-12 24 24z" fill="#1E4FD8"/><circle cx="170" cy="118" r="7" fill="#f2a93b"/></g>
        <g class="m"><path d="M208 376v14M392 376v14" stroke="#080F3A" stroke-width="7" stroke-linecap="round"/><rect x="206" y="262" width="188" height="80" rx="16" fill="#1a44bd"/><rect x="192" y="318" width="216" height="58" rx="12" fill="#1E4FD8"/><rect x="180" y="296" width="32" height="80" rx="13" fill="#173ca8"/><rect x="388" y="296" width="32" height="80" rx="13" fill="#173ca8"/><rect x="226" y="286" width="44" height="38" rx="8" fill="#f2a93b"/></g>
        <g class="m"><path d="M478 340c-30-20-34-50-24-74 16 16 22 38 24 74zM480 340c-2-40 6-66 22-86 12 28 4 62-22 86zM480 340c10-26 26-38 48-42-4 24-20 38-48 42z" fill="#2f8f5b"/><path d="M460 338h42l-6 44h-30z" fill="#f2a93b"/></g>
      </g>
      <rect id="haOmbre" x="0" y="0" width="600" height="440" fill="#080F3A"/>
    </g>
    <path d="M300 40V104" stroke="#fff" stroke-width="3"/>
    <path d="M272 130a28 28 0 0 1 56 0z" fill="#fff"/><circle id="haAmpoule" cx="300" cy="132" r="9" fill="#5A6070"/>
    <path d="M60 40H540V340L590 430H10L60 340Z" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
    <g id="haRouleau"><path d="M84 0h14v34H40v26" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><rect x="33" y="58" width="14" height="52" rx="6" fill="#f2a93b"/><rect x="-2" y="-13" width="84" height="26" rx="8" fill="#ffe9c9" stroke="#d9b27c" stroke-width="2"/></g>
  </svg>
  <p class="hero__etape" aria-hidden="true"><span></span></p>`;

  const $ = s => zone.querySelector(s), $$ = s => [...zone.querySelectorAll(s)];
  const svg = $('svg'), P = $$('.p'), Q = $$('.s'), C = $$('.c'), M = $$('.m');
  const rouleau = $('#haRouleau'), ombre = $('#haOmbre'), cone = $('#haCone'), ampoule = $('#haAmpoule'), texte = $('.hero__etape span');
  const borne = v => Math.min(1, Math.max(0, v));
  const doux = v => 1 - Math.pow(1 - borne(v), 3);
  const debuts = []; let TOTAL = 0;
  ETAPES.forEach(e => { debuts.push(TOTAL); TOTAL += e.duree; });

  /* ---- Affiche la scène à l'instant t (en secondes) ---- */
  function dessiner(t) {
    const k = i => borne((t - debuts[i]) / ETAPES[i].duree);
    // 1. plaques de BA13
    P.forEach((p, i) => { const v = doux(k(0) * 2.2 - i * .4); p.setAttribute('transform', `translate(0 ${(-310 * (1 - v)).toFixed(1)})`); });
    // 2. peinture : le rouleau descend puis remonte, bande après bande
    const f = k(1) * 6;
    Q.forEach((q, i) => {
      const h = 300 * borne(f - i);
      q.setAttribute('height', h.toFixed(1)); q.setAttribute('y', (i % 2 ? 340 - h : 40).toFixed(1));
    });
    const n = Math.min(5, Math.floor(f)), r = f - n;
    rouleau.style.opacity = k(1) > 0 && k(1) < 1 ? 1 : 0;
    rouleau.setAttribute('transform', `translate(${60 + n * 80} ${(n % 2 ? 340 - 300 * r : 40 + 300 * r).toFixed(1)})`);
    // 3. carrelage
    C.forEach((c, i) => { c.style.opacity = borne(k(2) * 26 - i); });
    // 4. lumière
    const l = k(3) <= 0 ? 0 : k(3) < .15 ? .8 : k(3) < .3 ? .15 : 1; // petit clignotement
    ombre.style.opacity = .2 * (1 - l); cone.style.opacity = .6 * l; ampoule.setAttribute('fill', l > .5 ? '#ffd966' : '#5A6070');
    // 5. mobilier
    M.forEach((m, i) => { const v = doux((t - debuts[4] - i * .22) / .7); m.style.opacity = v; m.setAttribute('transform', `translate(0 ${(26 * (1 - v)).toFixed(1)})`); });
    svg.style.opacity = t > TOTAL ? 1 - .75 * borne((t - TOTAL) / FONDU) : .25 + .75 * borne(t / .5);
    let e = 0; debuts.forEach((d, i) => { if (t >= d) e = i; });
    if (texte.textContent !== ETAPES[e].nom) texte.textContent = ETAPES[e].nom;
  }

  /* ---- Lecture : en pause hors écran, image fixe si l'utilisateur limite les animations ---- */
  const calme = matchMedia('(prefers-reduced-motion: reduce)');
  let t = 0, avant = 0, id = 0, visible = false;
  const boucle = ms => {
    t = (t + Math.min(.1, (ms - avant) / 1000)) % (TOTAL + FONDU); avant = ms;
    dessiner(t); id = requestAnimationFrame(boucle);
  };
  const regler = () => {
    cancelAnimationFrame(id);
    if (calme.matches) dessiner(TOTAL);
    else if (visible) { avant = performance.now(); id = requestAnimationFrame(boucle); }
  };
  dessiner(0);
  new IntersectionObserver(e => { visible = e[0].isIntersecting; regler(); }).observe(zone);
  calme.addEventListener('change', regler);
};
