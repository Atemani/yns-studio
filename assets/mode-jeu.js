// YNS Studio — page « Mode jeu » : navigation L1/R1, onglet actif, carrousel de missions, sélection des offres.
// Aucune donnée collectée, aucun service tiers.
(function () {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const behavior = () => (reduced.matches ? 'auto' : 'smooth');

  /* --- Onglets du menu + L1 / R1 --- */
  const tabs = [...document.querySelectorAll('.hud-tabs a')];
  const sections = tabs.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  let current = 0;

  const setActive = (index) => {
    current = index;
    tabs.forEach((a, i) => {
      a.classList.toggle('is-active', i === index);
      if (i === index) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
    // garde l'onglet actif visible quand la barre défile (mobile)
    const tab = tabs[index];
    const bar = tab && tab.parentElement;
    if (bar && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2, behavior: behavior() });
    }
  };

  if ('IntersectionObserver' in window && sections.length) {
    const visible = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => visible.set(e.target, e.isIntersecting ? e.intersectionRatio : 0));
      let best = -1, bestRatio = 0;
      sections.forEach((s, i) => { const r = visible.get(s) || 0; if (r > bestRatio) { bestRatio = r; best = i; } });
      if (best >= 0 && best !== current) setActive(best);
    }, { rootMargin: '-30% 0px -50% 0px', threshold: [0, 0.01, 0.25, 0.5, 1] });
    sections.forEach(s => observer.observe(s));
  }

  const go = (step) => {
    const next = Math.min(sections.length - 1, Math.max(0, current + step));
    sections[next].scrollIntoView({ behavior: behavior(), block: 'start' });
    setActive(next);
  };
  document.querySelectorAll('.hud-shoulder').forEach(btn =>
    btn.addEventListener('click', () => go(Number(btn.dataset.step))));

  // Raccourcis clavier façon manette : Q = L1, E = R1 (ignorés pendant la saisie)
  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    const key = event.key.toLowerCase();
    if (key === 'q') go(-1);
    else if (key === 'e') go(1);
  });

  /* --- Carrousel des missions --- */
  const covers = document.getElementById('covers');
  if (covers) {
    const items = [...covers.querySelectorAll('.cover')];
    const counter = document.getElementById('cover-index');
    const indexNow = () => {
      const left = covers.scrollLeft;
      let best = 0;
      items.forEach((item, i) => {
        if (Math.abs(item.offsetLeft - covers.offsetLeft - left) < Math.abs(items[best].offsetLeft - covers.offsetLeft - left)) best = i;
      });
      // en fin de course, la dernière carte est la carte courante
      if (left + covers.clientWidth >= covers.scrollWidth - 4) best = items.length - 1;
      return best;
    };
    const update = () => {
      const i = indexNow();
      items.forEach((item, n) => item.classList.toggle('is-current', n === i));
      if (counter) counter.textContent = String(i + 1);
    };
    let ticking = false;
    covers.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    }, { passive: true });
    document.querySelectorAll('[data-cover]').forEach(btn => btn.addEventListener('click', () => {
      const target = items[(indexNow() + Number(btn.dataset.cover) + items.length) % items.length];
      covers.scrollTo({ left: target.offsetLeft - covers.offsetLeft, behavior: behavior() });
    }));
    covers.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        document.querySelector(`[data-cover="${event.key === 'ArrowRight' ? 1 : -1}"]`).click();
      }
    });
  }

  /* --- Sélection des offres web (onglets accessibles) --- */
  const tablist = document.querySelector('.loadout-tabs');
  if (tablist) {
    const buttons = [...tablist.querySelectorAll('[role="tab"]')];
    const select = (btn, focus) => {
      buttons.forEach(b => {
        const on = b === btn;
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
        document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) btn.focus();
    };
    buttons.forEach(b => b.addEventListener('click', () => select(b, false)));
    tablist.addEventListener('keydown', (event) => {
      const i = buttons.indexOf(document.activeElement);
      if (i < 0) return;
      const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (event.key in keys) {
        event.preventDefault();
        select(buttons[(i + keys[event.key] + buttons.length) % buttons.length], true);
      } else if (event.key === 'Home') { event.preventDefault(); select(buttons[0], true); }
      else if (event.key === 'End') { event.preventDefault(); select(buttons[buttons.length - 1], true); }
    });
    // Sans JavaScript, toutes les offres restent visibles ; avec, seule la première est affichée.
    select(buttons[0], false);
  }
})();
