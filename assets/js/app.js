/* =========================================================
   Navegação, tema, KaTeX e inicialização
   ========================================================= */
(function(){
  'use strict';

  /* ---------- KaTeX ---------- */
  window.renderMath = function(el){
    if (!window.renderMathInElement) return;
    renderMathInElement(el, {
      delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
      throwOnError: false
    });
  };

  /* ---------- Tema claro/escuro ---------- */
  function setTheme(t){
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('dt-theme', t); } catch (e) {}
    document.dispatchEvent(new Event('themechange'));
    document.querySelectorAll('[data-theme-toggle]').forEach(b => b.setAttribute('aria-pressed', t === 'dark'));
  }
  document.querySelectorAll('[data-theme-toggle]').forEach(b => b.addEventListener('click', () => {
    setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  }));

  /* ---------- Menu lateral (celular) ---------- */
  const sidebar = document.getElementById('sidebar'), scrim = document.getElementById('scrim'), menuBtn = document.getElementById('menuBtn');
  const closeMenu = () => { sidebar.classList.remove('open'); scrim.classList.remove('show'); menuBtn.setAttribute('aria-expanded', 'false'); };
  menuBtn.addEventListener('click', () => {
    const open = !sidebar.classList.contains('open');
    sidebar.classList.toggle('open', open); scrim.classList.toggle('show', open); menuBtn.setAttribute('aria-expanded', open);
  });
  scrim.addEventListener('click', closeMenu);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Rotas: #area ou #area/bloco ---------- */
  const AREAS = ['inicio', 'linear', 'superficial', 'volumetrica', 'liquidos', 'aplicacoes'];
  function route(){
    const [area0, part] = decodeURIComponent(location.hash.replace('#', '')).split('/');
    const area = AREAS.includes(area0) ? area0 : 'inicio';
    document.querySelectorAll('.area').forEach(s => s.classList.toggle('active', s.dataset.area === area));
    document.querySelectorAll('.toc > a[data-area]').forEach(a => {
      const on = a.dataset.area === area;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    closeMenu();
    const target = part ? document.getElementById(`${area}-${part}`) : null;
    requestAnimationFrame(() => {
      if (target) target.scrollIntoView({ block: 'start' });
      else if (AREAS.includes(area0)) document.getElementById(`area-${area}`).scrollIntoView({ block: 'start' });
    });
  }
  window.addEventListener('hashchange', route);

  /* ---------- Inicialização ---------- */
  window.renderStaticFigs && renderStaticFigs();
  window.initExercises && initExercises();
  route();
  renderMath(document.getElementById('conteudo'));
  window.initSims && initSims();
  setTheme(document.documentElement.getAttribute('data-theme') || 'light');
})();
