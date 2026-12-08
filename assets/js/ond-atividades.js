/* =========================================================
   Ondulatória — questões por tema e atividades
   (quiz, afirmativas, situações-problema, flashcards, caça-palavras)
   ========================================================= */
(function(){
  'use strict';
  const D = window.OND;
  if (!D) return;
  const FIG = window.FIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuffle(a).slice(0, n);
  const L = 'ABCDE';
  const ROM = ['I', 'II', 'III', 'IV', 'V'];
  const math = el => window.renderMath && renderMath(el);

  /* ---------- placar geral ---------- */
  const score = { ok: 0, tot: 0 };
  const bump = ok => {
    score.tot++; if (ok) score.ok++;
    const a = $('#globalScore'), b = $('#globalTotal');
    if (a) a.textContent = score.ok; if (b) b.textContent = score.tot;
  };

  /* Liga botões de alternativa: marca certa/errada e chama done(ok) */
  function wireOpts(box, ans, done){
    const btns = [...box.querySelectorAll('.opt')];
    btns.forEach((b, i) => b.addEventListener('click', () => {
      if (box.dataset.answered) return;
      box.dataset.answered = '1';
      const ok = i === ans;
      btns.forEach((x, j) => { x.disabled = true; if (j === ans) x.classList.add('correct'); else if (j === i) x.classList.add('wrong'); });
      bump(ok);
      done(ok, i);
    }));
  }
  const optsHTML = list => `<div class="opts">${list.map((o, i) => `<button type="button" class="opt"><span class="letter">${L[i]})</span><span>${o}</span></button>`).join('')}</div>`;
  const fb = ok => `<div class="feedback ${ok ? 'ok' : 'no'}">${ok ? 'Correto.' : 'Incorreto.'}</div>`;

  /* =========================================================
     1. Questões por tema (com resolução passo a passo)
     ========================================================= */
  let uid = 0;
  function renderTema(root){
    const lista = D.TEMAS[root.dataset.tema] || [];
    root.innerHTML = '';
    lista.forEach((q, n) => {
      const id = 'ondsol' + (++uid);
      const el = document.createElement('article');
      el.className = 'q';
      el.innerHTML = `
        <div class="q-top">Questão ${n + 1}<span class="sep">·</span>teórica</div>
        <h5>${q.title}</h5>
        ${q.fig && FIG[q.fig] ? `<figure class="fig">${FIG[q.fig](q.figOpt)}</figure>` : ''}
        <p class="stmt">${q.stmt}</p>
        ${optsHTML(q.opts)}
        <div class="fbx"></div>
        <div class="q-actions">
          <button type="button" class="acc-btn" aria-expanded="false" aria-controls="${id}">Ver resolução passo a passo</button>
          <button type="button" class="retry">Tentar de novo</button>
        </div>
        <div class="solution" id="${id}" hidden>
          <ol>${q.sol.map(s => `<li><div class="st">${s}</div></li>`).join('')}</ol>
          <div class="ans">Resposta: ${L[q.ans]}) ${q.opts[q.ans]}</div>
        </div>`;
      root.appendChild(el);
      const wire = () => wireOpts(el.querySelector('.opts'), q.ans, ok => { el.querySelector('.fbx').innerHTML = fb(ok); });
      wire();
      const acc = el.querySelector('.acc-btn'), sol = el.querySelector('.solution');
      acc.addEventListener('click', () => {
        const open = acc.getAttribute('aria-expanded') !== 'true';
        acc.setAttribute('aria-expanded', open); sol.hidden = !open;
        acc.textContent = open ? 'Ocultar resolução' : 'Ver resolução passo a passo';
      });
      el.querySelector('.retry').addEventListener('click', () => {
        const box = el.querySelector('.opts');
        box.outerHTML = optsHTML(q.opts);
        el.querySelector('.fbx').innerHTML = '';
        wire();
      });
    });
    math(root);
  }

  /* =========================================================
     2. Quiz: 10 de 30 a cada carregamento
     ========================================================= */
  function renderQuiz(root){
    const qs = pick(D.QUIZ, 10);
    let ok = 0, done = 0;
    root.innerHTML = `<div class="act-bar"><span class="act-score" aria-live="polite">Acertos: <b>0</b> de 10</span><button type="button" class="btn" data-new>Sortear outras 10</button></div><div class="act-list"></div>`;
    const list = root.querySelector('.act-list');
    qs.forEach((q, n) => {
      const ord = shuffle(q.o.map((t, i) => ({ t, i })));
      const ans = ord.findIndex(x => x.i === q.a);
      const el = document.createElement('article');
      el.className = 'q';
      el.innerHTML = `<div class="q-top">Pergunta ${n + 1} de 10<span class="sep">·</span>${D.NOME[q.t]}</div>
        <p class="stmt"><b>${q.q}</b></p>${optsHTML(ord.map(x => x.t))}<div class="fbx"></div>`;
      list.appendChild(el);
      wireOpts(el.querySelector('.opts'), ans, r => {
        if (r) ok++; done++;
        el.querySelector('.fbx').innerHTML = fb(r) + `<div class="why"><b>Por quê:</b> ${q.e}</div>`;
        root.querySelector('.act-score b').textContent = ok;
        if (done === 10) root.querySelector('.act-score').insertAdjacentHTML('beforeend', ` <span class="done">· quiz concluído</span>`);
      });
    });
    root.querySelector('[data-new]').addEventListener('click', () => { renderQuiz(root); root.scrollIntoView({ block: 'start' }); });
  }

  /* =========================================================
     3. Afirmativas: 1 a 5 afirmativas sorteadas por item
     ========================================================= */
  const lista = idx => idx.length === 1 ? idx[0] : idx.slice(0, -1).join(', ') + ' e ' + idx[idx.length - 1];
  function descreve(mask, k){
    if (k === 1) return mask ? 'A afirmativa I é verdadeira.' : 'A afirmativa I é falsa.';
    const on = ROM.slice(0, k).filter((_, i) => mask & (1 << i));
    if (on.length === 0) return 'Nenhuma é verdadeira.';
    if (on.length === k) return k === 2 ? 'I e II são verdadeiras.' : 'Todas são verdadeiras.';
    if (on.length === 1) return `Apenas ${on[0]} é verdadeira.`;
    return `Apenas ${lista(on)} são verdadeiras.`;
  }
  function montaItem(it){
    const k = 1 + Math.floor(Math.random() * 5);
    const stm = pick(it.p, k);
    let mask = 0; stm.forEach(([, v], i) => { if (v) mask |= 1 << i; });
    const total = 1 << k;
    const nOpt = Math.min(total, 5);
    const outros = shuffle([...Array(total).keys()].filter(m => m !== mask)).slice(0, nOpt - 1);
    const masks = shuffle([mask, ...outros]);
    return { k, stm, mask, masks, ans: masks.indexOf(mask) };
  }
  function renderAfirm(root){
    const itens = pick(D.AFIRM, 10);
    let ok = 0;
    root.innerHTML = `<div class="act-bar"><span class="act-score" aria-live="polite">Acertos: <b>0</b> de 10</span><button type="button" class="btn" data-new>Sortear outros 10 itens</button></div><div class="act-list"></div>`;
    const list = root.querySelector('.act-list');
    itens.forEach((it, n) => {
      const m = montaItem(it);
      const el = document.createElement('article');
      el.className = 'q';
      el.innerHTML = `<div class="q-top">Item ${n + 1} de 10<span class="sep">·</span>${it.t === 'mistura' ? 'Todos os temas' : D.NOME[it.t]}<span class="sep">·</span>${m.k} afirmativa${m.k > 1 ? 's' : ''}</div>
        <p class="stmt"><b>${it.s}</b></p>
        <ol class="afirm">${m.stm.map(([t], i) => `<li><span class="rom">${ROM[i]}.</span><span>${t}</span></li>`).join('')}</ol>
        <p class="stmt">Marque a alternativa correta:</p>
        ${optsHTML(m.masks.map(x => descreve(x, m.k)))}<div class="fbx"></div>`;
      list.appendChild(el);
      wireOpts(el.querySelector('.opts'), m.ans, r => {
        if (r) ok++;
        root.querySelector('.act-score b').textContent = ok;
        el.querySelectorAll('.afirm li').forEach((li, i) => {
          const v = m.stm[i][1];
          li.classList.add(v ? 'is-v' : 'is-f');
          li.insertAdjacentHTML('beforeend', `<span class="vf">${v ? 'Verdadeira' : 'Falsa'}</span>`);
        });
        el.querySelector('.fbx').innerHTML = fb(r) + `<div class="why"><b>Resposta:</b> ${descreve(m.mask, m.k)}</div>`;
      });
    });
    root.querySelector('[data-new]').addEventListener('click', () => { renderAfirm(root); root.scrollIntoView({ block: 'start' }); });
  }

  /* =========================================================
     4. Situações-problema: qual fenômeno atua?
     ========================================================= */
  const FEN = ['reflexao', 'refracao', 'interferencia', 'difracao', 'polarizacao'];
  function renderSit(root){
    const qs = pick(D.SIT, 10);
    let ok = 0;
    root.innerHTML = `<div class="act-bar"><span class="act-score" aria-live="polite">Acertos: <b>0</b> de 10</span><button type="button" class="btn" data-new>Sortear outras situações</button></div><div class="act-list"></div>`;
    const list = root.querySelector('.act-list');
    qs.forEach((q, n) => {
      const el = document.createElement('article');
      el.className = 'q sit';
      el.innerHTML = `<div class="q-top">Situação ${n + 1} de 10</div>
        <p class="stmt"><b>${q.s}</b></p>
        <p class="stmt">Qual fenômeno ondulatório atua?</p>
        <div class="opts fen">${FEN.map(f => `<button type="button" class="opt"><span>${D.NOME[f]}</span></button>`).join('')}</div>
        <div class="fbx"></div>`;
      list.appendChild(el);
      wireOpts(el.querySelector('.opts'), FEN.indexOf(q.a), r => {
        if (r) ok++;
        root.querySelector('.act-score b').textContent = ok;
        el.querySelector('.fbx').innerHTML = fb(r) + `<ul class="why">
          <li><b>Fenômeno:</b> ${D.NOME[q.a]}.</li>
          <li><b>O que acontece:</b> ${q.e}</li>
          <li><b>Característica da onda:</b> ${q.car}</li></ul>`;
      });
    });
    root.querySelector('[data-new]').addEventListener('click', () => { renderSit(root); root.scrollIntoView({ block: 'start' }); });
  }

  /* =========================================================
     5. Flashcards (virar com clique, Enter ou espaço)
     ========================================================= */
  function renderFlash(root){
    let deck = D.FLASH.map((c, i) => i), pos = 0;
    root.innerHTML = `
      <div class="flash-wrap">
        <button type="button" class="flashcard" aria-live="polite">
          <span class="fc-inner"><span class="fc-face fc-front"></span><span class="fc-face fc-back"></span></span>
        </button>
        <div class="flash-ctrl">
          <button type="button" class="btn" data-prev>← Anterior</button>
          <span class="fc-count"></span>
          <button type="button" class="btn" data-next>Próximo →</button>
        </div>
        <div class="flash-ctrl"><button type="button" class="btn" data-shuf>Embaralhar</button><span class="hint">Clique no cartão para virar.</span></div>
      </div>`;
    const card = root.querySelector('.flashcard');
    const show = () => {
      const [f, b] = D.FLASH[deck[pos]];
      card.classList.remove('flip');
      root.querySelector('.fc-front').innerHTML = `<small>Conceito</small><b>${esc(f)}</b><em>toque para ver</em>`;
      root.querySelector('.fc-back').innerHTML = `<small>${esc(f)}</small><span>${esc(b)}</span>`;
      card.setAttribute('aria-label', `Cartão ${pos + 1}: ${f}. Clique para virar.`);
      root.querySelector('.fc-count').textContent = `${pos + 1} / ${deck.length}`;
    };
    card.addEventListener('click', () => card.classList.toggle('flip'));
    root.querySelector('[data-prev]').addEventListener('click', () => { pos = (pos - 1 + deck.length) % deck.length; show(); });
    root.querySelector('[data-next]').addEventListener('click', () => { pos = (pos + 1) % deck.length; show(); });
    root.querySelector('[data-shuf]').addEventListener('click', () => { deck = shuffle(deck); pos = 0; show(); });
    root.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { pos = (pos + 1) % deck.length; show(); }
      if (e.key === 'ArrowLeft') { pos = (pos - 1 + deck.length) % deck.length; show(); }
    });
    show();
  }

  /* =========================================================
     6. Caça-palavras (gerado a cada carregamento)
     ========================================================= */
  const DIRS = [[0, 1], [1, 0], [1, 1], [-1, 1]];
  function gerarGrade(palavras, N){
    for (let tent = 0; tent < 60; tent++){
      const g = Array.from({ length: N }, () => Array(N).fill(''));
      const pos = {};
      let ok = true;
      for (const w of palavras.slice().sort((a, b) => b.length - a.length)){
        let colocou = false;
        for (let t = 0; t < 300 && !colocou; t++){
          const [dr, dc] = DIRS[Math.floor(Math.random() * DIRS.length)];
          const r0 = Math.floor(Math.random() * N), c0 = Math.floor(Math.random() * N);
          const r1 = r0 + dr * (w.length - 1), c1 = c0 + dc * (w.length - 1);
          if (r1 < 0 || r1 >= N || c1 >= N) continue;
          let cabe = true;
          for (let i = 0; i < w.length; i++){ const ch = g[r0 + dr * i][c0 + dc * i]; if (ch && ch !== w[i]) { cabe = false; break; } }
          if (!cabe) continue;
          for (let i = 0; i < w.length; i++) g[r0 + dr * i][c0 + dc * i] = w[i];
          pos[w] = [r0, c0, r1, c1];
          colocou = true;
        }
        if (!colocou) { ok = false; break; }
      }
      if (!ok) continue;
      const AL = 'ABCDEFGHIJLMNOPQRSTUVXZ';
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!g[r][c]) g[r][c] = AL[Math.floor(Math.random() * AL.length)];
      return { g, pos };
    }
    return null;
  }
  function renderCaca(root){
    const sel = pick(D.PALAVRAS, 10);
    const ws = sel.map(x => x[0]);
    const N = Math.max(13, ...ws.map(w => w.length));
    const res = gerarGrade(ws, N);
    if (!res) return renderCaca(root);
    const { g, pos } = res;
    const achadas = new Set();
    root.innerHTML = `
      <div class="act-bar"><span class="act-score" aria-live="polite">Encontradas: <b>0</b> de ${ws.length}</span><button type="button" class="btn" data-new>Novo caça-palavras</button></div>
      <ul class="caca-help"><li>Clique na primeira letra e depois na última letra da palavra.</li><li>As palavras estão na horizontal, na vertical ou na diagonal, sem acentos.</li></ul>
      <div class="caca">
        <div class="caca-grid" style="--n:${N}" role="group" aria-label="Grade de letras">${g.map((row, r) => row.map((ch, c) => `<button type="button" class="cell" data-r="${r}" data-c="${c}" aria-label="Linha ${r + 1}, coluna ${c + 1}: ${ch}">${ch}</button>`).join('')).join('')}</div>
        <ol class="caca-list">${sel.map(([w, d]) => `<li data-w="${w}"><span class="dica">${d}</span><span class="pal" aria-hidden="true">${'_ '.repeat(w.length).trim()}</span></li>`).join('')}</ol>
      </div>
      <p class="caca-msg" aria-live="polite"></p>`;
    const grid = root.querySelector('.caca-grid');
    const cell = (r, c) => grid.querySelector(`.cell[data-r="${r}"][data-c="${c}"]`);
    const msg = root.querySelector('.caca-msg');
    let start = null;
    const clearStart = () => { if (start) cell(...start).classList.remove('start'); start = null; };
    const tenta = (a, b) => {
      for (const w of ws){
        if (achadas.has(w)) continue;
        const [r0, c0, r1, c1] = pos[w];
        const ida = a[0] === r0 && a[1] === c0 && b[0] === r1 && b[1] === c1;
        const volta = b[0] === r0 && b[1] === c0 && a[0] === r1 && a[1] === c1;
        if (ida || volta){
          achadas.add(w);
          const dr = Math.sign(r1 - r0), dc = Math.sign(c1 - c0);
          for (let i = 0; i < w.length; i++) cell(r0 + dr * i, c0 + dc * i).classList.add('found');
          const li = root.querySelector(`.caca-list li[data-w="${w}"]`);
          li.classList.add('ok'); li.querySelector('.pal').textContent = w; li.querySelector('.pal').removeAttribute('aria-hidden');
          root.querySelector('.act-score b').textContent = achadas.size;
          msg.textContent = achadas.size === ws.length ? 'Parabéns: você encontrou todas as palavras!' : `Achou: ${w}.`;
          return;
        }
      }
      msg.textContent = 'Essa seleção não forma uma palavra da lista. Tente de novo.';
    };
    const escolhe = el => {
      if (!el || !el.classList.contains('cell')) return;
      const rc = [+el.dataset.r, +el.dataset.c];
      if (!start){ start = rc; el.classList.add('start'); return; }
      if (start[0] === rc[0] && start[1] === rc[1]) { clearStart(); return; }
      const a = start; clearStart(); tenta(a, rc);
    };
    // arrastar (mouse/touch) ou clicar em duas letras
    let downCell = null, moved = false;
    grid.addEventListener('pointerdown', e => { const el = e.target.closest('.cell'); if (!el) return; downCell = el; moved = false; if (!start) escolhe(el); else { escolhe(el); downCell = null; } });
    grid.addEventListener('pointermove', e => { if (downCell && e.buttons) moved = true; });
    grid.addEventListener('pointerup', e => {
      if (!downCell) return;
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const cel = el && el.closest && el.closest('.cell');
      if (moved && cel && cel !== downCell && start) escolhe(cel);
      downCell = null;
    });
    grid.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('cell')) { e.preventDefault(); escolhe(e.target); } });
    root.querySelector('[data-new]').addEventListener('click', () => renderCaca(root));
  }

  /* ---------- inicialização ---------- */
  window.initOndulatoria = function(){
    document.querySelectorAll('.ond-ex[data-tema]').forEach(renderTema);
    const m = { quiz: renderQuiz, afirm: renderAfirm, sit: renderSit, flash: renderFlash, caca: renderCaca };
    Object.entries(m).forEach(([id, fn]) => { const el = document.getElementById('act-' + id); if (el) fn(el); });
    const chip = $('#chipQ');
    if (chip){
      const n = Object.values(D.TEMAS).reduce((s, a) => s + a.length, 0);
      chip.textContent = `${n} questões`;
    }
  };
})();
