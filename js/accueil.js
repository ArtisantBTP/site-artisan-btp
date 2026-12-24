/* ==========================================================================
   ACCUEIL — chiffres animés, galerie défilante, phrase d'engagement
   ========================================================================== */
(() => {
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Chiffres qui comptent (+150, 10 ans, 48h) ---- */
  if (!calme) document.querySelectorAll('.hero__stat strong').forEach(el => {
    const final = el.textContent, m = final.match(/\d+/);
    if (!m) return;
    const debut = performance.now() + 400, duree = 1600;
    const pas = ms => {
      const v = Math.min(1, Math.max(0, (ms - debut) / duree));
      el.textContent = v < 1 ? final.replace(m[0], Math.round(m[0] * (1 - Math.pow(1 - v, 3)))) : final;
      if (v < 1) requestAnimationFrame(pas);
    };
    requestAnimationFrame(pas);
  });

  /* ---- Galerie : défile seule, se met en pause au survol, au toucher ou avec le bouton ---- */
  const piste = document.getElementById('defilePiste'), bouton = document.getElementById('defilePause');
  if (piste) {
    const serie = piste.querySelector('.defile__serie');
    if (!calme) {
      const copie = serie.cloneNode(true);
      copie.setAttribute('aria-hidden', 'true');
      copie.querySelectorAll('button').forEach(b => { b.tabIndex = -1; });
      piste.appendChild(copie);
      let pause = false, survol = false, visible = false, x = 0, avant = 0, reprise = 0;
      const boucle = ms => {
        const dt = Math.min(50, ms - avant); avant = ms;
        const largeur = serie.offsetWidth;
        if (Math.abs(piste.scrollLeft - x) > 2) x = piste.scrollLeft; // l'utilisateur a fait défiler
        if (!pause && !survol && ms > reprise) x += dt * .04;
        if (x >= largeur) x -= largeur;
        piste.scrollLeft = x;
        if (visible) requestAnimationFrame(boucle);
      };
      new IntersectionObserver(e => {
        const v = e[0].isIntersecting;
        if (v && !visible) { visible = true; avant = performance.now(); requestAnimationFrame(boucle); }
        visible = v;
      }).observe(piste);
      piste.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') survol = true; });
      piste.addEventListener('pointerleave', () => { survol = false; });
      piste.addEventListener('focusin', () => { survol = true; });
      piste.addEventListener('focusout', () => { survol = false; });
      piste.addEventListener('touchmove', () => { reprise = performance.now() + 2500; }, { passive: true });
      bouton.hidden = false;
      bouton.addEventListener('click', () => { pause = !pause; bouton.textContent = pause ? 'Reprendre le défilement' : 'Mettre en pause'; });
    }
    /* Clic : photo en grand, dans la fenêtre déjà utilisée par le site */
    const fenetre = document.getElementById('imageModal'), grande = document.getElementById('modalImg');
    piste.addEventListener('click', e => {
      const img = e.target.closest('.defile__photo')?.querySelector('img');
      if (img) { grande.src = img.src; grande.alt = img.alt; fenetre.style.display = 'flex'; }
    });
    addEventListener('keydown', e => { if (e.key === 'Escape') fenetre.style.display = 'none'; });
  }

  /* ---- Phrase d'engagement : chaque ligne s'allume au défilement ---- */
  const lignes = document.querySelectorAll('.engagement span');
  if (lignes.length && !calme) {
    let attente = false;
    const allumer = () => {
      attente = false;
      lignes.forEach(l => {
        const y = l.parentElement.getBoundingClientRect().top + l.offsetTop - l.parentElement.offsetTop;
        l.style.setProperty('--allume', Math.min(1, Math.max(0, (innerHeight * .88 - y) / (innerHeight * .3))).toFixed(3));
      });
    };
    addEventListener('scroll', () => { if (!attente) { attente = true; requestAnimationFrame(allumer); } }, { passive: true });
    addEventListener('resize', allumer);
    allumer();
  }
})();
