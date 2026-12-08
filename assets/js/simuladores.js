/* =========================================================
   Simuladores interativos (HTML5 Canvas, 60 FPS)
   ========================================================= */
(function(){
  'use strict';

  /* ---------------- utilidades ---------------- */
  const nf = (x, d = 2) => Number(x).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  // número formatado para dentro do KaTeX (vírgula decimal sem espaço extra)
  const tn = (x, d = 2) => nf(x, d).replace(',', '#').replace(/\./g, '\\,').replace('#', '{,}');
  const sgn = (x, d) => (x > 0 ? '+' : x < 0 ? '−' : '') + nf(Math.abs(x), d);
  const tsg = (x, d) => (x < 0 ? '(-' + tn(-x, d) + ')' : tn(x, d));
  // lista de passos: texto à esquerda, fórmula centralizada na linha de baixo
  const steps = list => `<ol>${list.map(([t, f]) => `<li><div class="st">${t}</div>${f ? `<div class="eq">\\[${f}\\]</div>` : ''}</li>`).join('')}</ol>`;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ABS_ZERO = -273.15;

  // materiais: α em 10^-6 °C^-1 ; densidade em g/cm³
  const MAT = {
    aluminio: { nome: 'Alumínio', a: 23, d: 2.70, cor: '#aeb8c6' },
    latao:    { nome: 'Latão',    a: 19, d: 8.50, cor: '#d9b45a' },
    cobre:    { nome: 'Cobre',    a: 17, d: 8.96, cor: '#c98a4b' },
    ferro:    { nome: 'Ferro',    a: 12, d: 7.87, cor: '#7f8794' },
    chumbo:   { nome: 'Chumbo',   a: 29, d: 11.34, cor: '#8a8fa3' },
    vidro:    { nome: 'Vidro',    a: 9,  d: 2.50, cor: '#9fd3e8' },
    invar:    { nome: 'Invar',    a: 1.2, d: 8.05, cor: '#6f7c6a' }
  };
  const matOpts = keys => keys.map(k => ({ v: k, t: `${MAT[k].nome} (α = ${nf(MAT[k].a, MAT[k].a % 1 ? 1 : 0)} × 10⁻⁶ °C⁻¹)` }));

  // cores do tema (lidas das variáveis CSS)
  let COL = null;
  const col = () => {
    if (COL) return COL;
    const cs = getComputedStyle(document.documentElement), g = n => cs.getPropertyValue(n).trim();
    COL = { bg: g('--canvas-bg'), grid: g('--canvas-grid'), ink: g('--canvas-ink'), muted: g('--text-muted'),
      hot: g('--accent-color'), cold: g('--accent-cold'), ok: g('--ok'), bad: g('--bad'), line: g('--line'), panel: g('--bg-secondary'),
      dark: document.documentElement.getAttribute('data-theme') === 'dark' };
    return COL;
  };
  document.addEventListener('themechange', () => { COL = null; });

  // mistura de cores hex
  const hex = h => { if (h.startsWith('rgb')) return h.match(/\d+/g).slice(0, 3).map(Number); h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); };
  const mix = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(t, 0, 1)))).join(',')})`; };
  // cor associada à temperatura: frio azul, ambiente neutro, quente vermelho
  const tempTint = (base, dT, span) => dT >= 0 ? mix(base, '#ff5a2c', dT / span * .75) : mix(base, '#3d7bff', -dT / span * .75);

  // escala "bonita" para réguas
  const nice = x => { const p = Math.pow(10, Math.floor(Math.log10(x))); const m = x / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; };

  function roundRect(ctx, x, y, w, h, r){ ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }

  function drawThermo(ctx, x, y, h, frac, label){
    const C = col();
    ctx.save();
    ctx.lineWidth = 2; ctx.strokeStyle = C.ink; ctx.fillStyle = C.bg;
    roundRect(ctx, x - 7, y, 14, h, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y + h + 8, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const c = frac > .5 ? mix('#f2b53a', '#ff3b1f', (frac - .5) * 2) : mix('#3d7bff', '#f2b53a', frac * 2);
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.arc(x, y + h + 8, 8, 0, Math.PI * 2); ctx.fill();
    const fh = clamp(frac, 0, 1) * (h - 8);
    ctx.fillRect(x - 3.5, y + h - fh, 7, fh + 4);
    if (label){ ctx.fillStyle = C.ink; ctx.font = '700 13px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillText(label, x, y - 8); }
    ctx.restore();
  }

  function drawFlame(ctx, x, y, s, t){
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (let i = 0; i < 3; i++){
      const wob = Math.sin(t * 12 + i * 2) * 3;
      ctx.fillStyle = ['#ff5a2c', '#ff9f1c', '#ffd166'][i];
      const k = 1 - i * .28;
      ctx.beginPath();
      ctx.moveTo(-14 * k, 0);
      ctx.quadraticCurveTo(-16 * k, -22 * k, wob * k, -44 * k);
      ctx.quadraticCurveTo(16 * k, -22 * k, 14 * k, 0);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  function arrow(ctx, x1, y1, x2, y2, color, w = 2){
    ctx.save(); ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    const a = Math.atan2(y2 - y1, x2 - x1), L = 8;
    if (Math.hypot(x2 - x1, y2 - y1) > 10){
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - L * Math.cos(a - .4), y2 - L * Math.sin(a - .4)); ctx.lineTo(x2 - L * Math.cos(a + .4), y2 - L * Math.sin(a + .4)); ctx.fill();
    }
    ctx.restore();
  }
  function dblArrow(ctx, x1, y1, x2, y2, color, w = 2){ const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; arrow(ctx, mx, my, x1, y1, color, w); arrow(ctx, mx, my, x2, y2, color, w); }
  function text(ctx, s, x, y, o = {}){
    ctx.save(); ctx.fillStyle = o.color || col().ink; ctx.font = `${o.weight || 600} ${o.size || 13}px system-ui,sans-serif`;
    ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'alphabetic'; ctx.fillText(s, x, y); ctx.restore();
  }

  /* ---------------- construtor genérico ---------------- */
  const SIMS = [];
  let uid = 0;

  function makeSim(root, cfg){
    const sim = { root, cfg, state: {}, ctrls: {}, dirty: true, visible: false, t: 0 };
    root.innerHTML = `
      <div class="sim-head"><b>${cfg.title}</b></div>
      <div class="sim-body">
        <div class="stage"><canvas role="img" aria-label="${cfg.aria || cfg.title}"></canvas></div>
        <div class="panel"></div>
      </div>
      <div class="readout"><div class="kpis"></div><div class="calc"></div></div>
      ${cfg.note ? `<p class="sim-note">${cfg.note}</p>` : ''}`;
    const panel = root.querySelector('.panel');
    sim.canvas = root.querySelector('canvas');
    sim.ctx = sim.canvas.getContext('2d');
    sim.stage = root.querySelector('.stage');
    sim.kpis = root.querySelector('.kpis');
    sim.calc = root.querySelector('.calc');

    cfg.controls.forEach(c => {
      const id = `sim${++uid}-${c.id}`;
      const wrap = document.createElement('div');
      wrap.className = 'ctrl';
      if (c.type === 'range'){
        wrap.innerHTML = `
          <label for="${id}"><span>${c.label}</span><span class="val"><input type="number" aria-label="${c.label} (valor numérico)" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}"><span>${c.unit || ''}</span></span></label>
          <input type="range" id="${id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}">
          ${c.hint ? `<div class="hint">${c.hint}</div>` : ''}<div class="err" role="alert"></div>`;
        const range = wrap.querySelector('input[type=range]'), num = wrap.querySelector('input[type=number]'), err = wrap.querySelector('.err');
        const apply = (v, from) => {
          sim.state[c.id] = v;
          if (from !== 'range') range.value = v;
          if (from !== 'num') num.value = +(+v).toFixed(4);
          err.textContent = ''; num.setCustomValidity('');
          sim.dirty = true; c.onChange && c.onChange(v, sim);
        };
        range.addEventListener('input', () => apply(+range.value, 'range'));
        range.addEventListener('pointerdown', () => { sim._drag = true; });
        ['pointerup', 'pointercancel', 'blur'].forEach(ev => range.addEventListener(ev, () => { sim._drag = false; }));
        num.addEventListener('change', () => {
          const v = parseFloat(String(num.value).replace(',', '.'));
          let msg = '';
          if (!isFinite(v)) msg = 'Digite um número válido.';
          else if (c.validate) msg = c.validate(v, sim.state) || '';
          if (!msg && (v < c.min || v > c.max)) msg = `Use um valor entre ${nf(c.min, 0)} e ${nf(c.max, 0)} ${c.unit || ''}.`;
          if (msg){ err.textContent = msg; num.setCustomValidity(msg); num.value = sim.state[c.id]; return; }
          apply(v, 'num');
        });
        sim.ctrls[c.id] = { set: v => apply(v), range, num };
      } else if (c.type === 'select'){
        wrap.innerHTML = `<label for="${id}"><span>${c.label}</span></label><select id="${id}">${c.options.map(o => `<option value="${o.v}">${o.t}</option>`).join('')}</select>${c.hint ? `<div class="hint">${c.hint}</div>` : ''}`;
        const sel = wrap.querySelector('select'); sel.value = c.value;
        sel.addEventListener('change', () => { sim.state[c.id] = sel.value; sim.dirty = true; c.onChange && c.onChange(sel.value, sim); });
        sim.ctrls[c.id] = { set: v => { sel.value = v; sim.state[c.id] = v; sim.dirty = true; } };
      } else if (c.type === 'toggle'){
        wrap.innerHTML = `<label class="toggle"><input type="checkbox" ${c.value ? 'checked' : ''}> ${c.label}</label>`;
        const cb = wrap.querySelector('input');
        cb.addEventListener('change', () => { sim.state[c.id] = cb.checked; sim.dirty = true; });
        sim.ctrls[c.id] = { set: v => { cb.checked = v; sim.state[c.id] = v; } };
      } else if (c.type === 'buttons'){
        wrap.innerHTML = `<div class="btn-row">${c.buttons.map((b, i) => `<button type="button" class="btn ${b.cls || ''}" data-i="${i}" ${b.toggle ? `aria-pressed="${!!b.value}"` : ''}>${b.label}</button>`).join('')}</div>`;
        wrap.querySelectorAll('button').forEach(btn => {
          const b = c.buttons[+btn.dataset.i];
          if (b.toggle) sim.state[b.id] = !!b.value;
          btn.addEventListener('click', () => {
            if (b.toggle){ sim.state[b.id] = !sim.state[b.id]; btn.setAttribute('aria-pressed', sim.state[b.id]); if (b.labels) btn.innerHTML = b.labels[+sim.state[b.id]]; }
            b.onClick && b.onClick(sim, btn); sim.dirty = true;
          });
          if (b.toggle && b.labels) btn.innerHTML = b.labels[+!!b.value];
          if (b.id) sim.ctrls[b.id] = { btn, set: v => { sim.state[b.id] = v; btn.setAttribute('aria-pressed', v); if (b.labels) btn.innerHTML = b.labels[+v]; } };
        });
      }
      if (c.type !== 'buttons') sim.state[c.id] = c.value;
      panel.appendChild(wrap);
    });
    Object.assign(sim.state, cfg.init ? cfg.init() : {});

    const resize = () => {
      const w = sim.stage.clientWidth || 600;
      const h = w < 520 ? Math.round(cfg.h * .85) : cfg.h;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sim.stage.style.height = h + 'px';
      sim.canvas.width = Math.round(w * dpr); sim.canvas.height = Math.round(h * dpr);
      sim.w = w; sim.h = h; sim.dpr = dpr; sim.dirty = true;
    };
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(sim.stage); else window.addEventListener('resize', resize);
    resize();

    if ('IntersectionObserver' in window){
      new IntersectionObserver(es => es.forEach(e => { sim.visible = e.isIntersecting; if (sim.visible) sim.dirty = true; })).observe(root);
    } else sim.visible = true;

    sim.lastReadout = 0;
    SIMS.push(sim);
    return sim;
  }

  function renderReadout(sim, force){
    const r = sim.cfg.readout(sim.state, sim);
    sim.kpis.innerHTML = r.kpis.map(k => `<div class="kpi ${k.cls || ''}"><span>${k.l}</span><b>${k.v}</b></div>`).join('');
    if (force || r.calc !== sim.lastCalc){
      sim.lastCalc = r.calc;
      sim.calc.innerHTML = r.calc;
      if (window.renderMath) window.renderMath(sim.calc);
    }
  }

  let last = performance.now();
  function loop(now){
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    SIMS.forEach(sim => {
      if (!sim.visible || !sim.root.offsetParent) return;
      sim.t += dt;
      const busy = sim.cfg.step ? sim.cfg.step(sim.state, dt, sim) : false;
      const C = col();
      const ctx = sim.ctx;
      ctx.setTransform(sim.dpr, 0, 0, sim.dpr, 0, 0);
      ctx.fillStyle = C.bg; ctx.fillRect(0, 0, sim.w, sim.h);
      sim.cfg.draw(ctx, sim.w, sim.h, sim.state, sim);
      if (sim.dirty || (busy && now - sim.lastReadout > 120)){
        renderReadout(sim, sim.dirty);
        sim.lastReadout = now; sim.dirty = false;
      }
    });
    requestAnimationFrame(loop);
  }

  // aproxima um valor exibido do valor-alvo (animação suave)
  const ease = (cur, target, dt, speed = 6) => { const d = target - cur; return Math.abs(d) < 1e-9 ? target : cur + d * (1 - Math.exp(-speed * dt)); };

  /* =========================================================
     0) PARTÍCULAS — origem microscópica
     ========================================================= */
  const SIM_DEFS = window.SIM_DEFS = Object.assign(window.SIM_DEFS || {}, {});

  SIM_DEFS.particulas = {
    title: 'Agitação térmica em um sólido (modelo de partículas)',
    aria: 'Rede de partículas que vibram mais e se afastam com o aumento da temperatura',
    h: 360,
    controls: [
      { type: 'range', id: 'T', label: 'Temperatura', min: -273, max: 1000, step: 1, value: 20, unit: '°C',
        hint: 'Não existe temperatura abaixo do zero absoluto (−273,15 °C = 0 K).',
        validate: v => v < ABS_ZERO ? 'Impossível: abaixo do zero absoluto (−273,15 °C).' : '' },
      { type: 'toggle', id: 'ref', label: 'Mostrar tamanho a 20 °C (tracejado)', value: true },
      { type: 'toggle', id: 'trail', label: 'Mostrar “nuvem” de vibração', value: false }
    ],
    init: () => ({ Ta: 20, ph: Array.from({ length: 120 }, () => [Math.random() * 6.28, Math.random() * 6.28, .7 + Math.random() * .6, .7 + Math.random() * .6]) }),
    step: (s, dt) => { s.Ta = ease(s.Ta, s.T, dt, 5); return Math.abs(s.Ta - s.T) > .05 || true; },
    draw(ctx, w, h, s, sim){
      const C = col(), TK = s.Ta + 273.15, TK0 = 293.15;
      const cols = w < 520 ? 7 : 10, rows = 6;
      const base = Math.min((w - 120) / (cols + 1), (h - 90) / (rows + 1)) * .82;
      const sp = base * (1 + .22 * (TK - TK0) / 1000);      // espaçamento (exagerado)
      const amp = base * .17 * Math.sqrt(TK / TK0);          // amplitude ∝ √T
      const cx = w / 2, cy = h / 2 + 6;
      const W = (cols - 1) * sp, H = (rows - 1) * sp;
      const W0 = (cols - 1) * base, H0 = (rows - 1) * base;
      if (s.ref){
        ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = C.muted; ctx.lineWidth = 1.5;
        ctx.strokeRect(cx - W0 / 2 - base * .45, cy - H0 / 2 - base * .45, W0 + base * .9, H0 + base * .9); ctx.restore();
      }
      ctx.save(); ctx.strokeStyle = tempTint(C.dark ? '#5b6380' : '#9aa6b8', s.Ta - 20, 700); ctx.lineWidth = 2;
      roundRect(ctx, cx - W / 2 - sp * .45, cy - H / 2 - sp * .45, W + sp * .9, H + sp * .9, 10); ctx.stroke(); ctx.restore();
      const fill = s.Ta >= 20 ? mix('#f2b53a', '#ff3b1f', (s.Ta - 20) / 700) : mix('#3d7bff', '#f2b53a', (s.Ta + 273) / 293);
      const r = base * .2;
      const t = sim.t;
      let k = 0;
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++, k++){
        const p = s.ph[k % s.ph.length];
        const x0 = cx - W / 2 + i * sp, y0 = cy - H / 2 + j * sp;
        const f = 6 + 10 * Math.sqrt(TK / 1300);
        const x = x0 + amp * Math.sin(t * f * p[2] + p[0]), y = y0 + amp * Math.cos(t * f * p[3] + p[1]);
        if (s.trail){ ctx.fillStyle = fill; ctx.globalAlpha = .12; ctx.beginPath(); ctx.arc(x0, y0, amp + r, 0, 6.29); ctx.fill(); ctx.globalAlpha = 1; }
        ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.29); ctx.fill();
        ctx.strokeStyle = C.dark ? '#0008' : '#0003'; ctx.lineWidth = 1; ctx.stroke();
      }
      drawThermo(ctx, 34, 40, h - 110, (s.Ta + 273) / 1273, '');
      text(ctx, `${nf(s.Ta, 0)} °C`, 34, h - 22, { align: 'center', weight: 800, color: fill });
      text(ctx, `${nf(s.Ta + 273.15, 0)} K`, 34, h - 6, { align: 'center', size: 11, color: C.muted });
    },
    readout(s){
      const TK = s.T + 273.15, rel = Math.sqrt(TK / 293.15);
      const dist = (1 + .22 * (TK - 293.15) / 1000);
      return {
        kpis: [
          { l: 'Temperatura', v: `${nf(s.T, 0)} °C = ${nf(TK, 0)} K`, cls: s.T >= 20 ? 'hot' : 'cold' },
          { l: 'Agitação (vs. 20 °C)', v: `× ${nf(rel, 2)}` },
          { l: 'Distância média (modelo)', v: `${sgn((dist - 1) * 100, 1)} %` },
          { l: 'Situação', v: s.T > 20 ? 'Dilatação' : s.T < 20 ? 'Contração' : 'Referência', cls: s.T > 20 ? 'hot' : s.T < 20 ? 'cold' : '' }
        ],
        calc: s.T <= -273
          ? `<ul><li><b>Zero absoluto:</b> agitação térmica mínima.</li><li>Nenhum corpo pode ser resfriado abaixo de \\(0\\,\\text{K}\\).</li></ul>`
          : `<ul>${s.T > 20 ? '<li><b>Aquecimento:</b> as partículas recebem energia.</li><li>Vibram com maior amplitude.</li><li>Ficam, em média, mais afastadas: o corpo <b>dilata</b>.</li>' : s.T < 20 ? '<li><b>Resfriamento:</b> as partículas perdem energia.</li><li>Vibram menos.</li><li>Ficam, em média, mais próximas: o corpo <b>contrai</b>.</li>' : '<li>Temperatura de referência: 20 °C.</li><li>Mexa no controle para aquecer ou resfriar.</li>'}</ul>
             <p class="st">Energia cinética média das partículas:</p><div class="eq">\\[E_c \\propto T\\,(\\text{K})\\]</div>`
      };
    },
    note: 'Modelo qualitativo: o afastamento entre as partículas foi exagerado para ficar visível. Em sólidos reais a variação é de milésimos.'
  };

  /* =========================================================
     1) LINEAR — barra, régua e lente de zoom
     ========================================================= */
  SIM_DEFS.linear = {
    title: 'Laboratório de dilatação linear (1D)',
    aria: 'Barra metálica sobre uma régua com lente de aumento mostrando a variação de comprimento',
    h: 410,
    controls: [
      { type: 'range', id: 'L0', label: 'Comprimento inicial (L₀)', min: 1, max: 100, step: .5, value: 10, unit: 'm',
        validate: v => v <= 0 ? 'O comprimento precisa ser positivo.' : '' },
      { type: 'range', id: 'dT', label: 'Variação de temperatura (ΔT)', min: -100, max: 300, step: 1, value: 100, unit: '°C',
        hint: 'Temperatura inicial fixa: T₀ = 20 °C.',
        validate: v => 20 + v < ABS_ZERO ? 'A temperatura final ficaria abaixo do zero absoluto.' : '' },
      { type: 'select', id: 'mat', label: 'Material', value: 'aluminio', options: matOpts(['aluminio', 'cobre', 'ferro', 'vidro']) },
      { type: 'buttons', buttons: [
        { label: 'Aquecer +50 °C', cls: 'primary', onClick: sim => sim.ctrls.dT.set(clamp(sim.state.dT + 50, -100, 300)) },
        { label: 'Resfriar −50 °C', cls: 'cold', onClick: sim => sim.ctrls.dT.set(clamp(sim.state.dT - 50, -100, 300)) },
        { label: 'Zerar ΔT', onClick: sim => sim.ctrls.dT.set(0) } ] }
    ],
    init: () => ({ dTa: 0 }),
    step: (s, dt) => { s.dTa = ease(s.dTa, s.dT, dt, 4); return Math.abs(s.dTa - s.dT) > .01; },
    draw(ctx, w, h, s){
      const C = col(), m = MAT[s.mat], a = m.a * 1e-6;
      const dLa = s.L0 * a * s.dTa, dLt = s.L0 * a * s.dT;   // em metros (animado / alvo)
      const x0 = 70, x1 = w - 30;
      const n1 = nice(s.L0 * 1.1);
      const R = n1 >= s.L0 * 2.2 ? n1 / 2 : n1;
      const sc = (x1 - x0) / R;
      // régua
      const ry = 34;
      ctx.fillStyle = C.dark ? '#2a3150' : '#f6e7b8'; roundRect(ctx, x0 - 6, ry, x1 - x0 + 12, 26, 4); ctx.fill();
      ctx.strokeStyle = C.ink; ctx.lineWidth = 1; ctx.stroke();
      const stepM = nice(R / 10), minor = stepM / 5;
      ctx.fillStyle = C.ink; ctx.strokeStyle = C.ink;
      for (let v = 0; v <= R + 1e-9; v += minor){
        const x = x0 + v * sc, major = Math.abs(v / stepM - Math.round(v / stepM)) < 1e-6;
        ctx.beginPath(); ctx.moveTo(x, ry + 26); ctx.lineTo(x, ry + 26 - (major ? 12 : 6)); ctx.stroke();
        const every = stepM * sc < 30 ? 2 : 1, idx = Math.round(v / stepM);
        if (major && idx % every === 0 && x < x1 - 34) text(ctx, nf(v, stepM < 1 ? 1 : 0), x, ry + 12, { size: 11, align: 'center' });
      }
      text(ctx, `${nf(R, 0)} m`, x1 - 2, ry + 12, { size: 11, align: 'right', weight: 800 });
      // suporte fixo à esquerda
      ctx.fillStyle = C.muted; ctx.fillRect(x0 - 16, 70, 16, 46);
      for (let i = 0; i < 5; i++){ ctx.beginPath(); ctx.moveTo(x0 - 16, 74 + i * 9); ctx.lineTo(x0 - 24, 82 + i * 9); ctx.strokeStyle = C.muted; ctx.stroke(); }
      // barra
      const by = 76, bh = 34, xe = x0 + (s.L0 + dLa) * sc;
      const g = ctx.createLinearGradient(0, by, 0, by + bh);
      const base = tempTint(m.cor, s.dTa, 300);
      g.addColorStop(0, mix(m.cor, '#ffffff', .45)); g.addColorStop(.45, base); g.addColorStop(1, mix(base, '#000000', .35));
      ctx.fillStyle = g; roundRect(ctx, x0, by, xe - x0, bh, 4); ctx.fill();
      ctx.strokeStyle = C.dark ? '#0009' : '#0004'; ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.rect(x0, by, xe - x0, bh); ctx.clip();
      text(ctx, w < 560 ? m.nome : `${m.nome} · L₀ = ${nf(s.L0, 1)} m`, x0 + 10, by + 22, { color: '#14192b', weight: 700 }); ctx.restore();
      // marca de L0
      const xL0 = x0 + s.L0 * sc;
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = C.muted; ctx.beginPath(); ctx.moveTo(xL0, ry + 26); ctx.lineTo(xL0, by + bh + 14); ctx.stroke(); ctx.restore();
      // termômetro
      drawThermo(ctx, 30, 150, h - 220, (20 + s.dTa + 80) / 400, '');
      text(ctx, `${nf(20 + s.dTa, 0)} °C`, 30, h - 30, { align: 'center', weight: 800, color: s.dTa >= 0 ? C.hot : C.cold });
      // lente de zoom
      const r = Math.min(110, (h - 200) / 2, (w - 140) / 2.4);
      const lx = Math.min(Math.max(xL0, 110 + r), w - r - 16), ly = by + bh + 38 + r;
      const spanMm = Math.max(nice(Math.abs(dLt) * 1000 * 1.7), 1);    // largura visível na lente (mm)
      const ppmm = (2 * r * .8) / spanMm;
      const centerMm = dLt * 1000 / 2;
      const X = mm => lx + (mm - centerMm) * ppmm;   // mm relativos a L0
      ctx.save(); ctx.strokeStyle = C.muted; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.moveTo(xe, by + bh); ctx.lineTo(lx - r * .6, ly - r * .8); ctx.moveTo(xe, by + bh); ctx.lineTo(lx + r * .6, ly - r * .8); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, r, 0, 6.29); ctx.fillStyle = C.panel; ctx.fill(); ctx.clip();
      // grade micrométrica
      const tick = nice(spanMm / 10);
      ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
      for (let v = Math.floor((centerMm - spanMm) / tick) * tick; v <= centerMm + spanMm; v += tick){ ctx.beginPath(); ctx.moveTo(X(v), ly - r); ctx.lineTo(X(v), ly + r); ctx.stroke(); }
      // barra ampliada
      const g2 = ctx.createLinearGradient(0, ly - 26, 0, ly + 14);
      g2.addColorStop(0, mix(m.cor, '#ffffff', .45)); g2.addColorStop(.45, base); g2.addColorStop(1, mix(base, '#000000', .35));
      ctx.fillStyle = g2; ctx.fillRect(lx - r - 2, ly - 26, X(dLa * 1000) - (lx - r - 2), 40);
      // L0 e ΔL
      ctx.setLineDash([5, 4]); ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(0), ly - r); ctx.lineTo(X(0), ly + r); ctx.stroke(); ctx.setLineDash([]);
      text(ctx, 'L₀', X(0) + (dLt >= 0 ? -6 : 6), ly - 34, { align: dLt >= 0 ? 'right' : 'left', weight: 800 });
      if (Math.abs(dLa * 1000 * ppmm) > 4) dblArrow(ctx, X(0), ly + 30, X(dLa * 1000), ly + 30, s.dTa >= 0 ? C.hot : C.cold, 2.5);

      // escala
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lx - tick * ppmm / 2, ly + r - 18); ctx.lineTo(lx + tick * ppmm / 2, ly + r - 18); ctx.stroke();
      text(ctx, `${nf(tick, tick < 1 ? (tick < .1 ? 2 : 1) : 0)} mm`, lx, ly + r - 24, { align: 'center', size: 11 });
      ctx.restore();
      ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(lx, ly, r, 0, 6.29); ctx.stroke();
      ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(lx + r * .72, ly + r * .72); ctx.lineTo(lx + r * 1.02, ly + r * 1.02); ctx.stroke(); ctx.lineCap = 'butt';
      text(ctx, `lente: aumento ≈ ${nf(ppmm * 1000 / sc, 0)}×`, lx, ly - r - 8, { align: 'center', size: 11, color: C.muted });
      text(ctx, `ΔL = ${sgn(dLa * 1000, 2)} mm`, lx, ly + r + 22, { align: 'center', weight: 800, size: 15, color: s.dTa >= 0 ? C.hot : C.cold });
    },
    readout(s){
      const m = MAT[s.mat], a = m.a, dL = s.L0 * a * 1e-6 * s.dT, L = s.L0 + dL;
      return {
        kpis: [
          { l: 'α do ' + m.nome.toLowerCase(), v: `${nf(a, 0)}×10⁻⁶ °C⁻¹` },
          { l: 'T₀ → T', v: `20 → ${nf(20 + s.dT, 0)} °C`, cls: s.dT >= 0 ? 'hot' : 'cold' },
          { l: 'ΔL', v: `${sgn(dL * 1000, 2)} mm`, cls: s.dT >= 0 ? 'hot' : 'cold' },
          { l: 'L final', v: `${nf(L, 5)} m`, cls: 'ok' }
        ],
        calc: steps([
          ['Equação:', `\\Delta L = L_0 \\cdot \\alpha \\cdot \\Delta T`],
          ['Substituindo:', `\\Delta L = ${tn(s.L0, 1)} \\cdot (${tn(a, 0)} \\times 10^{-6}) \\cdot ${tsg(s.dT, 0)}`],
          [`Resultado${s.dT < 0 ? ' (negativo: contração)' : s.dT > 0 ? ' (positivo: dilatação)' : ''}:`, `\\Delta L = ${tn(dL, 6)}\\ \\text{m} = ${tn(dL * 1000, 2)}\\ \\text{mm}`],
          ['Comprimento final:', `L = L_0 + \\Delta L = ${tn(s.L0, 1)} + ${tsg(dL, 6)} = ${tn(L, 6)}\\ \\text{m}`]
        ])
      };
    },
    note: 'A barra é desenhada em escala real sobre a régua — por isso a dilatação quase não aparece. A lente de zoom amplia a extremidade direita da barra.'
  };

  /* =========================================================
     2) SUPERFICIAL — chapa com furo
     ========================================================= */
  SIM_DEFS.superficial = {
    title: 'Chapa quadrada com furo circular (2D)',
    aria: 'Chapa metálica com furo; ao aquecer, a chapa e o furo aumentam juntos',
    h: 380,
    controls: [
      { type: 'range', id: 'a0', label: 'Lado da chapa (a₀)', min: 10, max: 100, step: 1, value: 50, unit: 'cm',
        onChange: (v, sim) => { if (sim.state.D > v * .8) sim.ctrls.D.set(Math.floor(v * .8)); } },
      { type: 'range', id: 'D', label: 'Diâmetro do furo (D₀)', min: 0, max: 80, step: 1, value: 20, unit: 'cm',
        hint: 'O furo deve caber na chapa (no máx. 80% do lado).',
        validate: (v, s) => v > s.a0 * .8 ? 'O furo não cabe na chapa: diminua o diâmetro.' : v < 0 ? 'O diâmetro não pode ser negativo.' : '',
        onChange: (v, sim) => { if (v > sim.state.a0 * .8) sim.ctrls.D.set(Math.floor(sim.state.a0 * .8)); } },
      { type: 'range', id: 'dT', label: 'Variação de temperatura (ΔT)', min: -200, max: 500, step: 1, value: 300, unit: '°C',
        validate: v => 20 + v < ABS_ZERO ? 'A temperatura final ficaria abaixo do zero absoluto.' : '' },
      { type: 'select', id: 'mat', label: 'Material da chapa', value: 'aluminio', options: matOpts(['aluminio', 'latao', 'cobre', 'ferro', 'chumbo']) },
      { type: 'range', id: 'E', label: 'Ampliação visual da deformação', min: 1, max: 150, step: 1, value: 60, unit: '×',
        hint: 'Só muda o desenho; os números são sempre reais.' }
    ],
    init: () => ({ dTa: 0 }),
    step: (s, dt) => { s.dTa = ease(s.dTa, s.dT, dt, 4); return Math.abs(s.dTa - s.dT) > .01; },
    draw(ctx, w, h, s){
      const C = col(), m = MAT[s.mat], a = m.a * 1e-6;
      const f = 1 + a * s.dTa * s.E;                     // fator linear exagerado
      const cx = w / 2 + (w > 560 ? 30 : 0), cy = h / 2;
      const S0 = Math.min(w - 170, h - 70) / 1.3;          // px do lado para a0 = 100 cm
      const side0 = S0 * (.45 + .55 * s.a0 / 100), side = side0 * f;
      const R0 = side0 * s.D / s.a0 / 2, R = R0 * f;
      // chapa
      const base = tempTint(m.cor, s.dTa, 500);
      const g = ctx.createLinearGradient(cx - side / 2, cy - side / 2, cx + side / 2, cy + side / 2);
      g.addColorStop(0, mix(base, '#ffffff', .35)); g.addColorStop(1, mix(base, '#000000', .25));
      ctx.fillStyle = g; ctx.fillRect(cx - side / 2, cy - side / 2, side, side);
      ctx.strokeStyle = C.dark ? '#000a' : '#0005'; ctx.lineWidth = 1; ctx.strokeRect(cx - side / 2, cy - side / 2, side, side);
      if (R > 0){ ctx.fillStyle = C.bg; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.29); ctx.fill(); ctx.stroke(); }
      // contornos iniciais
      ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5;
      ctx.strokeRect(cx - side0 / 2, cy - side0 / 2, side0, side0);
      if (R0 > 0){ ctx.beginPath(); ctx.arc(cx, cy, R0, 0, 6.29); ctx.stroke(); }
      ctx.restore();
      // setas de expansão
      const hc = s.dTa >= 0 ? C.hot : C.cold;
      if (Math.abs(side - side0) > 6){
        arrow(ctx, cx + side0 / 2, cy - side0 / 4, cx + side / 2, cy - side / 4, hc, 2);
        arrow(ctx, cx - side0 / 2, cy + side0 / 4, cx - side / 2, cy + side / 4, hc, 2);
        if (R0 > 8) arrow(ctx, cx + R0 * .7, cy - R0 * .7, cx + R * .7, cy - R * .7, hc, 2);
      }
      if (R0 > 14) text(ctx, 'furo', cx, cy + 5, { align: 'center', weight: 800, color: hc });
      drawThermo(ctx, 34, 50, h - 130, (20 + s.dTa + 200) / 720, '');
      text(ctx, `${nf(20 + s.dTa, 0)} °C`, 34, h - 30, { align: 'center', weight: 800, color: hc });
      text(ctx, `tracejado: tamanho a 20 °C · deformação ampliada ${s.E}×`, w - 12, h - 10, { align: 'right', size: 11, color: C.muted });
    },
    readout(s){
      const m = MAT[s.mat], b = 2 * m.a, A0 = s.a0 * s.a0, dA = A0 * b * 1e-6 * s.dT;
      const Af0 = Math.PI * (s.D / 2) ** 2, dAf = Af0 * b * 1e-6 * s.dT;
      const pct = b * 1e-6 * s.dT * 100;
      return {
        kpis: [
          { l: 'β = 2α', v: `${nf(b, 0)}×10⁻⁶ °C⁻¹` },
          { l: 'ΔA da chapa', v: `${sgn(dA, 2)} cm²`, cls: s.dT >= 0 ? 'hot' : 'cold' },
          { l: 'ΔA do furo', v: `${sgn(dAf, 3)} cm²`, cls: s.dT >= 0 ? 'hot' : 'cold' },
          { l: 'Variação relativa (ambos)', v: `${sgn(pct, 3)} %`, cls: 'ok' }
        ],
        calc: steps([
          ['Coeficiente superficial:', `\\beta = 2\\alpha = 2 \\cdot ${tn(m.a, 0)}\\times10^{-6} = ${tn(b, 0)}\\times10^{-6}\\,{}^\\circ\\text{C}^{-1}`],
          ['Área inicial da chapa:', `A_0 = ${tn(s.a0, 0)}^2 = ${tn(A0, 0)}\\ \\text{cm}^2`],
          ['Variação da área da chapa:', `\\Delta A = ${tn(A0, 0)} \\cdot ${tn(b, 0)}\\times10^{-6} \\cdot ${tsg(s.dT, 0)} = ${tn(dA, 3)}\\ \\text{cm}^2`],
          ...(s.D > 0 ? [
            ['Área inicial do furo:', `A_{0,\\text{furo}} = \\pi \\cdot ${tn(s.D / 2, 1)}^2 \\approx ${tn(Af0, 2)}\\ \\text{cm}^2`],
            ['Variação da área do furo:', `\\Delta A_{\\text{furo}} = ${tn(Af0, 2)} \\cdot ${tn(b, 0)}\\times10^{-6} \\cdot ${tsg(s.dT, 0)} = ${tn(dAf, 4)}\\ \\text{cm}^2`],
            [`O furo ${s.dT > 0 ? '<b>aumenta</b>' : s.dT < 0 ? '<b>diminui</b>' : 'não muda'} na mesma porcentagem da chapa:`, `\\beta\\,\\Delta T = ${tn(pct, 3)}\\,\\%`]
          ] : [['Coloque um furo (D₀ &gt; 0) para comparar.', '']])
        ])
      };
    },
    note: 'Observe que o furo nunca “encolhe” no aquecimento: tudo se amplia como numa foto ampliada.'
  };

  /* =========================================================
     3) VOLUMÉTRICA — cubo + densidade
     ========================================================= */
  SIM_DEFS.volumetrica = {
    title: 'Bloco cúbico: volume e densidade (3D)',
    aria: 'Cubo metálico em perspectiva que aumenta de volume ao ser aquecido; barras comparam densidades',
    h: 380,
    controls: [
      { type: 'range', id: 'a0', label: 'Aresta inicial (a₀)', min: 1, max: 50, step: 1, value: 10, unit: 'cm' },
      { type: 'range', id: 'dT', label: 'Variação de temperatura (ΔT)', min: -200, max: 600, step: 1, value: 400, unit: '°C',
        validate: v => 20 + v < ABS_ZERO ? 'A temperatura final ficaria abaixo do zero absoluto.' : '' },
      { type: 'select', id: 'mat', label: 'Material', value: 'chumbo', options: matOpts(['aluminio', 'cobre', 'ferro', 'chumbo', 'vidro']) },
      { type: 'range', id: 'E', label: 'Ampliação visual da deformação', min: 1, max: 40, step: 1, value: 15, unit: '×', hint: 'Só muda o desenho; os números são reais.' }
    ],
    init: () => ({ dTa: 0 }),
    step: (s, dt) => { s.dTa = ease(s.dTa, s.dT, dt, 4); return Math.abs(s.dTa - s.dT) > .01; },
    draw(ctx, w, h, s){
      const C = col(), m = MAT[s.mat], a = m.a * 1e-6;
      const f = 1 + a * s.dTa * s.E;
      const narrow = w < 560;
      const cx = narrow ? w / 2 + 20 : w * .42, cy = h * .56;
      const S0 = Math.min(narrow ? w - 120 : w * .42, h - 120) * .62;
      const S = S0 * f, d = .45;
      const cube = (S, fillStyle, dashed) => {
        const x = cx - S / 2 - S * d * .35, y = cy - S / 2 + S * d * .3, dx = S * d * .7, dy = -S * d * .5;
        const P = [[x, y], [x + S, y], [x + S + dx, y + dy], [x + dx, y + dy]];
        const R = [[x + S, y], [x + S + dx, y + dy], [x + S + dx, y + S + dy], [x + S, y + S]];
        ctx.save();
        if (dashed){ ctx.setLineDash([6, 5]); ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; }
        [[P, .25], [R, -.2], [[[x, y], [x + S, y], [x + S, y + S], [x, y + S]], 0]].forEach(([poly, l]) => {
          ctx.beginPath(); poly.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
          if (!dashed){ ctx.fillStyle = l > 0 ? mix(fillStyle, '#ffffff', l) : mix(fillStyle, '#000000', -l); ctx.fill(); ctx.strokeStyle = C.dark ? '#000a' : '#0005'; ctx.lineWidth = 1; }
          ctx.stroke();
        });
        ctx.restore();
      };
      cube(S, tempTint(m.cor, s.dTa, 600), false);
      cube(S0, null, true);
      const hc = s.dTa >= 0 ? C.hot : C.cold;
      text(ctx, `${m.nome}`, cx - S * d * .35, cy + S * d * .3 + 5, { align: 'center', weight: 800, color: '#14192b' });
      // densidade
      if (!narrow){
        const bx = w - 150, by = 50, bh = h - 110;
        const d0 = m.d, d1 = m.d / (1 + 3 * a * s.dTa);
        const dmax = d0 * 1.03;
        text(ctx, 'Densidade (g/cm³)', bx + 50, by - 14, { align: 'center', size: 12, weight: 700 });
        [[d0, 'a 20 °C', C.muted], [d1, `a ${nf(20 + s.dTa, 0)} °C`, hc]].forEach(([dv, lb, c], i) => {
          const x = bx + i * 60, hh = bh * (dv / dmax) ** 12;   // escala amplificada p/ ver a diferença
          ctx.fillStyle = c; roundRect(ctx, x + 8, by + bh - hh, 36, hh, 4); ctx.fill();
          text(ctx, nf(dv, 3), x + 26, by + bh - hh - 6, { align: 'center', size: 11, weight: 800 });
          text(ctx, lb, x + 26, by + bh + 16, { align: 'center', size: 11 });
        });
        text(ctx, '(escala vertical ampliada)', bx + 50, by + bh + 32, { align: 'center', size: 10, color: C.muted });
      }
      drawThermo(ctx, 34, 50, h - 130, (20 + s.dTa + 200) / 820, '');
      text(ctx, `${nf(20 + s.dTa, 0)} °C`, 34, h - 30, { align: 'center', weight: 800, color: hc });
    },
    readout(s){
      const m = MAT[s.mat], g = 3 * m.a, V0 = s.a0 ** 3, dV = V0 * g * 1e-6 * s.dT, d1 = m.d / (1 + g * 1e-6 * s.dT);
      return {
        kpis: [
          { l: 'γ = 3α', v: `${nf(g, g % 1 ? 1 : 0)}×10⁻⁶ °C⁻¹` },
          { l: 'V₀', v: `${nf(V0, 0)} cm³` },
          { l: 'ΔV', v: `${sgn(dV, 3)} cm³`, cls: s.dT >= 0 ? 'hot' : 'cold' },
          { l: 'Densidade final', v: `${nf(d1, 4)} g/cm³`, cls: 'ok' }
        ],
        calc: steps([
          ['Coeficiente volumétrico:', `\\gamma = 3\\alpha = 3 \\cdot ${tn(m.a, m.a % 1 ? 1 : 0)}\\times10^{-6} = ${tn(g, g % 1 ? 1 : 0)}\\times10^{-6}\\,{}^\\circ\\text{C}^{-1}`],
          ['Volume inicial:', `V_0 = a_0^3 = ${tn(s.a0, 0)}^3 = ${tn(V0, 0)}\\ \\text{cm}^3`],
          ['Variação de volume:', `\\Delta V = ${tn(V0, 0)} \\cdot ${tn(g, g % 1 ? 1 : 0)}\\times10^{-6} \\cdot ${tsg(s.dT, 0)} = ${tn(dV, 3)}\\ \\text{cm}^3`],
          [`Densidade (massa constante) — ${s.dT > 0 ? 'diminui' : s.dT < 0 ? 'aumenta' : 'não muda'}:`, `d = \\dfrac{d_0}{1+\\gamma\\Delta T} = \\dfrac{${tn(m.d, 2)}}{${tn(1 + g * 1e-6 * s.dT, 5)}} \\approx ${tn(d1, 4)}\\ \\text{g/cm}^3`]
        ])
      };
    }
  };

  /* =========================================================
     4) LÍQUIDOS — frasco cheio + béquer graduado
     ========================================================= */
  const LIQ = {
    agua:     { nome: 'Água',            g: 210, cor: '#4f8ff0' },
    alcool:   { nome: 'Álcool etílico',  g: 1100, cor: '#b98cf0' },
    glicerina:{ nome: 'Glicerina',       g: 500, cor: '#f0c94f' },
    mercurio: { nome: 'Mercúrio',        g: 182, cor: '#b8c0cc' }
  };
  const FRASCO = {
    vidro: { nome: 'Vidro comum', g: 27 },
    pirex: { nome: 'Vidro pirex', g: 9.9 },
    aluminio: { nome: 'Alumínio', g: 69 }
  };
  SIM_DEFS.liquidos = {
    title: 'Dilatação real e aparente de um líquido',
    aria: 'Frasco cheio de líquido sobre um bico de gás; ao aquecer, o líquido transborda para um béquer graduado',
    h: 400,
    controls: [
      { type: 'range', id: 'T', label: 'Temperatura do sistema', min: 20, max: 100, step: 1, value: 20, unit: '°C',
        hint: 'Começa cheio até a boca a 20 °C (V₀ = 1000 cm³). Coeficientes γ em °C⁻¹.',
        validate: v => v < 20 ? 'Neste experimento o frasco está cheio a 20 °C: use T ≥ 20 °C.' : '' },
      { type: 'select', id: 'liq', label: 'Líquido', value: 'alcool', options: Object.keys(LIQ).map(k => ({ v: k, t: `${LIQ[k].nome} · γ ≈ ${LIQ[k].g}×10⁻⁶` })) },
      { type: 'select', id: 'fr', label: 'Frasco', value: 'vidro', options: Object.keys(FRASCO).map(k => ({ v: k, t: `${FRASCO[k].nome} · γ ≈ ${nf(FRASCO[k].g, FRASCO[k].g % 1 ? 1 : 0)}×10⁻⁶` })) },
      { type: 'buttons', buttons: [
        { id: 'fire', toggle: true, value: false, cls: '', labels: ['Ligar chama', 'Desligar chama'] },
        { label: 'Reiniciar (20 °C)', onClick: sim => { sim.state.fire = false; sim.ctrls.fire.set(false); sim.ctrls.T.set(20); } } ] }
    ],
    step(s, dt, sim){
      if (s.fire){
        if (s.T < 100){ const v = Math.min(100, s.T + dt * 8); s.T = v; sim.ctrls.T.range.value = v; sim.ctrls.T.num.value = Math.round(v); }
        return true;
      }
      return false;
    },
    draw(ctx, w, h, s, sim){
      const C = col(), L = LIQ[s.liq], Fr = FRASCO[s.fr], dT = s.T - 20;
      const V0 = 1000, dVr = V0 * L.g * 1e-6 * dT, dVf = V0 * Fr.g * 1e-6 * dT, dVa = dVr - dVf;
      const narrow = w < 560;
      // frasco (exagerado ×20)
      const fx = narrow ? w * .32 : w * .3, fBottom = h - 118;
      const fe = 1 + Fr.g * 1e-6 * dT * 20;
      const bw = 130 * fe * (narrow ? .8 : 1), bh = 170 * fe * (narrow ? .85 : 1), nw = 34 * fe, nh = 50 * fe;
      const path = () => {
        ctx.beginPath();
        ctx.moveTo(fx - nw / 2, fBottom - bh - nh);
        ctx.lineTo(fx - nw / 2, fBottom - bh);
        ctx.quadraticCurveTo(fx - bw / 2, fBottom - bh + 10, fx - bw / 2, fBottom - bh * .55);
        ctx.lineTo(fx - bw / 2, fBottom - 8); ctx.quadraticCurveTo(fx - bw / 2, fBottom, fx - bw / 2 + 8, fBottom);
        ctx.lineTo(fx + bw / 2 - 8, fBottom); ctx.quadraticCurveTo(fx + bw / 2, fBottom, fx + bw / 2, fBottom - 8);
        ctx.lineTo(fx + bw / 2, fBottom - bh * .55);
        ctx.quadraticCurveTo(fx + bw / 2, fBottom - bh + 10, fx + nw / 2, fBottom - bh);
        ctx.lineTo(fx + nw / 2, fBottom - bh - nh);
      };
      // líquido: frasco sempre cheio quando aquecido (transbordou)
      ctx.save(); path(); ctx.closePath(); ctx.clip();
      ctx.fillStyle = L.cor; ctx.globalAlpha = .8; ctx.fillRect(0, fBottom - bh - nh, w, bh + nh + 2);
      // bolhas de convecção
      if (s.fire){ ctx.fillStyle = '#ffffff'; ctx.globalAlpha = .5; for (let i = 0; i < 10; i++){ const t = (sim.t * .6 + i * .13) % 1; ctx.beginPath(); ctx.arc(fx + Math.sin(i * 7 + sim.t * 3) * bw * .3, fBottom - t * bh, 3, 0, 6.29); ctx.fill(); } }
      ctx.restore();
      ctx.save(); path(); ctx.strokeStyle = C.dark ? '#9fd3e8' : '#5a9cbf'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
      text(ctx, `${L.nome}`, fx, fBottom - bh * .35, { align: 'center', weight: 800, color: '#ffffff' });
      text(ctx, 'V₀ = 1000 cm³', fx, fBottom - bh * .35 + 18, { align: 'center', size: 12, color: '#ffffff' });
      // transbordamento
      const bx = narrow ? w * .74 : w * .62, bW = 84, bH = 150, bTop = fBottom - bH;
      if (dVa > .05){
        ctx.save(); ctx.strokeStyle = L.cor; ctx.globalAlpha = .85; ctx.lineWidth = s.fire ? 5 : 3; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(fx + nw / 2, fBottom - bh - nh);
        ctx.quadraticCurveTo(fx + nw / 2 + 40, fBottom - bh - nh - 20, bx - bW / 2 + 16, bTop - 30);
        ctx.lineTo(bx - bW / 2 + 16, bTop + bH - 2 - (dVa / 100) * (bH - 10));
        if (s.fire || sim.state._flow) ctx.stroke(); else { ctx.setLineDash([2, 6]); ctx.stroke(); }
        ctx.restore();
      }
      // béquer graduado
      ctx.fillStyle = L.cor; ctx.globalAlpha = .8;
      const lev = clamp(dVa / 100, 0, 1) * (bH - 10);
      ctx.fillRect(bx - bW / 2 + 2, bTop + bH - lev, bW - 4, lev); ctx.globalAlpha = 1;
      ctx.strokeStyle = C.dark ? '#9fd3e8' : '#5a9cbf'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(bx - bW / 2, bTop - 6); ctx.lineTo(bx - bW / 2, bTop + bH); ctx.lineTo(bx + bW / 2, bTop + bH); ctx.lineTo(bx + bW / 2, bTop - 6); ctx.stroke();
      ctx.lineWidth = 1; ctx.strokeStyle = C.ink;
      for (let v = 0; v <= 100; v += 10){
        const y = bTop + bH - v / 100 * (bH - 10);
        ctx.beginPath(); ctx.moveTo(bx + bW / 2, y); ctx.lineTo(bx + bW / 2 - (v % 50 ? 8 : 16), y); ctx.stroke();
        if (v % 20 === 0) text(ctx, String(v), bx + bW / 2 + 6, y + 4, { size: 10 });
      }
      text(ctx, 'cm³', bx + bW / 2 + 6, bTop - 10, { size: 10, color: C.muted });
      text(ctx, 'béquer: ΔV aparente', bx, bTop + bH + 18, { align: 'center', size: 12, weight: 700 });
      // bico de gás
      ctx.fillStyle = C.muted; ctx.fillRect(fx - 10, fBottom + 26, 20, 40); ctx.fillRect(fx - 30, fBottom + 62, 60, 8);
      ctx.fillStyle = C.ink; ctx.fillRect(fx - bw / 2 - 10, fBottom + 4, bw + 20, 5);
      if (s.fire) drawFlame(ctx, fx, fBottom + 28, .8, sim.t);
      // termômetro
      drawThermo(ctx, 30, 40, h - 190, (s.T - 20) / 80, '');
      text(ctx, `${nf(s.T, 0)} °C`, 30, h - 112, { align: 'center', weight: 800, color: s.T > 20 ? C.hot : C.ink });
      // barra empilhada
      const sx = 60, sy = h - 26, sw = w - 90;
      const max = Math.max(dVr, 1);
      ctx.fillStyle = C.grid; ctx.fillRect(sx, sy, sw, 14);
      ctx.fillStyle = C.cold; ctx.fillRect(sx, sy, sw * dVf / max, 14);
      ctx.fillStyle = L.cor; ctx.fillRect(sx + sw * dVf / max, sy, sw * Math.max(dVa, 0) / max, 14);
      text(ctx, `ΔV real = ${nf(dVf, 2)} (frasco) + ${nf(dVa, 2)} (aparente) = ${nf(dVr, 2)} cm³`, sx, sy - 6, { size: 12, weight: 700 });
    },
    readout(s){
      const L = LIQ[s.liq], Fr = FRASCO[s.fr], dT = s.T - 20, V0 = 1000;
      const gap = L.g - Fr.g, dVr = V0 * L.g * 1e-6 * dT, dVf = V0 * Fr.g * 1e-6 * dT, dVa = dVr - dVf;
      return {
        kpis: [
          { l: 'ΔT', v: `${nf(dT, 0)} °C`, cls: 'hot' },
          { l: 'ΔV do frasco', v: `${nf(dVf, 2)} cm³`, cls: 'cold' },
          { l: 'ΔV aparente (transbordou)', v: `${nf(dVa, 2)} cm³`, cls: 'ok' },
          { l: 'ΔV real do líquido', v: `${nf(dVr, 2)} cm³`, cls: 'hot' }
        ],
        calc: steps([
          ['Dilatação real do líquido:', `\\Delta V_{\\text{real}} = V_0\\,\\gamma_{\\text{líq}}\\,\\Delta T = 1000 \\cdot ${tn(L.g, 0)}\\times10^{-6} \\cdot ${tn(dT, 0)} = ${tn(dVr, 2)}\\ \\text{cm}^3`],
          ['Dilatação do frasco:', `\\Delta V_{\\text{rec}} = 1000 \\cdot ${tn(Fr.g, 1)}\\times10^{-6} \\cdot ${tn(dT, 0)} = ${tn(dVf, 2)}\\ \\text{cm}^3`],
          ['Coeficiente aparente:', `\\gamma_{\\text{ap}} = \\gamma_{\\text{real}} - \\gamma_{\\text{rec}} = ${tn(gap, 1)}\\times10^{-6}\\,{}^\\circ\\text{C}^{-1}`],
          ['Dilatação aparente (o que cai no béquer):', `\\Delta V_{\\text{ap}} = \\Delta V_{\\text{real}} - \\Delta V_{\\text{rec}} = ${tn(dVa, 2)}\\ \\text{cm}^3`]
        ])
      };
    },
    note: 'O contorno do frasco é ampliado 20× para que sua dilatação apareça. Para a água, usou-se γ médio entre 20 °C e 100 °C (na verdade γ da água varia com a temperatura).'
  };

  /* =========================================================
     5) BIMETÁLICA — chave elétrica / disjuntor térmico
     ========================================================= */
  const BI_KEYS = ['aluminio', 'latao', 'cobre', 'ferro', 'invar'];
  SIM_DEFS.bimetal = {
    title: 'Chave elétrica com lâmina bimetálica (disjuntor térmico)',
    aria: 'Lâmina bimetálica presa à esquerda; ao aquecer ela se curva e abre o contato, apagando a lâmpada',
    h: 360,
    controls: [
      { type: 'select', id: 'top', label: 'Metal da camada superior', value: 'cobre', options: matOpts(BI_KEYS) },
      { type: 'select', id: 'bot', label: 'Metal da camada inferior', value: 'aluminio', options: matOpts(BI_KEYS) },
      { type: 'range', id: 'T', label: 'Temperatura da lâmina', min: 0, max: 200, step: 1, value: 20, unit: '°C',
        hint: 'A lâmina foi soldada reta a 20 °C.' },
      { type: 'range', id: 'gap', label: 'Curso da mola do contato', min: .5, max: 5, step: .1, value: 2, unit: 'mm',
        hint: 'Quanto a ponta pode subir antes de perder o contato.' },
      { type: 'buttons', buttons: [ { id: 'fire', toggle: true, value: false, labels: ['Ligar chama', 'Desligar chama'] } ] },
      { type: 'toggle', id: 'amb', label: 'Trocar calor com o ambiente (esfria até 20 °C)', value: true }
    ],
    step(s, dt, sim){
      let T = s.T, moving = false;
      if (s.fire){ T = Math.min(200, T + dt * 12); moving = T < 200; }
      else if (s.amb && Math.abs(T - 20) > .05 && !sim._drag){ T = T + (20 - T) * (1 - Math.exp(-dt * .25)); moving = true; }
      if (T !== s.T){ s.T = T; sim.ctrls.T.range.value = T; sim.ctrls.T.num.value = Math.round(T); }
      return moving || s.fire;
    },
    geometry(s){
      const aT = MAT[s.top].a * 1e-6, aB = MAT[s.bot].a * 1e-6, h = 1e-3, L = .1;
      const k = 3 * (aT - aB) * (s.T - 20) / (2 * h);     // curvatura (1/m); k>0 curva para baixo
      const defl = -(k * L * L / 2);                         // deslocamento vertical da ponta (m, + para cima)
      return { k, defl, L, aT, aB };
    },
    draw(ctx, w, h, s, sim){
      const C = col(), G = this.geometry(s);
      const narrow = w < 560;
      const x0 = narrow ? 50 : 90, y0 = h * .3, Lpx = Math.min(w - x0 - 120, 420);
      const sc = Lpx / G.L;                    // px por metro (escala real!)
      const th = 9;                            // espessura desenhada de cada camada (ampliada)
      const gap = s.gap / 1000, open = G.defl > gap;
      // parede/suporte
      ctx.fillStyle = C.muted; ctx.fillRect(x0 - 26, y0 - 40, 26, 80);
      ctx.strokeStyle = C.bg; for (let i = 0; i < 8; i++){ ctx.beginPath(); ctx.moveTo(x0 - 26, y0 - 36 + i * 10); ctx.lineTo(x0 - 16, y0 - 46 + i * 10); ctx.stroke(); }
      // lâmina como arco: ponto ao longo do comprimento s
      const N = 60, kpx = G.k / sc;           // curvatura em 1/px
      const pt = (u, off) => {                // u em px ao longo da lâmina, off: deslocamento normal (px, + para baixo)
        if (Math.abs(kpx) < 1e-9) return [x0 + u, y0 + off];
        const th0 = u * kpx, R = 1 / kpx;
        return [x0 + (R - off) * Math.sin(th0) + 0 * off, y0 + R - (R - off) * Math.cos(th0) + 0];
      };
      const layer = (o1, o2, colr) => {
        ctx.beginPath();
        for (let i = 0; i <= N; i++){ const p = pt(i / N * Lpx, o1); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
        for (let i = N; i >= 0; i--){ const p = pt(i / N * Lpx, o2); ctx.lineTo(p[0], p[1]); }
        ctx.closePath(); ctx.fillStyle = colr; ctx.fill(); ctx.strokeStyle = C.dark ? '#000a' : '#0006'; ctx.lineWidth = 1; ctx.stroke();
      };
      layer(-th, 0, tempTint(MAT[s.top].cor, s.T - 20, 250));
      layer(0, th, tempTint(MAT[s.bot].cor, s.T - 20, 250));
      const tip = pt(Lpx, th);
      text(ctx, MAT[s.top].nome, x0 + 12, y0 - th - 6, { size: 12, weight: 700 });
      text(ctx, MAT[s.bot].nome, x0 + 12, y0 + th + 18, { size: 12, weight: 700 });
      // contato (mola) logo abaixo da ponta
      const cX = x0 + Lpx - 6, restY = y0 + th;
      const cY = open ? restY - gap * sc : Math.max(restY - G.defl * sc, restY - gap * sc);
      const touch = !open;
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath();
      const springTop = Math.min(cY, tip[1]) + (touch ? 0 : 0), baseY = y0 + 70;
      let yy = touch ? Math.max(cY, tip[1]) : cY;
      ctx.moveTo(cX, baseY);
      const turns = 7; for (let i = 1; i <= turns; i++){ ctx.lineTo(cX + (i % 2 ? 7 : -7), baseY - (baseY - yy - 8) * i / turns); }
      ctx.lineTo(cX, yy - 8 + 8); ctx.stroke();
      ctx.fillStyle = '#e0b84b'; ctx.fillRect(cX - 12, yy, 24, 7);
      ctx.fillStyle = C.muted; ctx.fillRect(cX - 18, baseY, 36, 8);
      // circuito
      const lampX = x0 + Lpx * .45, lampY = h - 64, batX = x0 + 10;
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x0 - 13, y0 + 40); ctx.lineTo(x0 - 13, lampY); ctx.lineTo(batX + 20, lampY); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(batX + 40, lampY); ctx.lineTo(lampX - 18, lampY); ctx.moveTo(lampX + 18, lampY); ctx.lineTo(cX, lampY); ctx.lineTo(cX, baseY + 8); ctx.stroke();
      // bateria
      ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(batX + 24, lampY - 14); ctx.lineTo(batX + 24, lampY + 14); ctx.stroke();
      ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(batX + 36, lampY - 8); ctx.lineTo(batX + 36, lampY + 8); ctx.stroke();
      // lâmpada
      if (touch){ const gr = ctx.createRadialGradient(lampX, lampY, 4, lampX, lampY, 60); gr.addColorStop(0, '#fff3b0'); gr.addColorStop(1, 'rgba(255,220,80,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(lampX, lampY, 60, 0, 6.29); ctx.fill(); }
      ctx.fillStyle = touch ? '#ffd84d' : (C.dark ? '#2b3350' : '#e4e7ef'); ctx.strokeStyle = C.ink; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(lampX, lampY, 18, 0, 6.29); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(lampX - 8, lampY + 4); ctx.lineTo(lampX - 3, lampY - 6); ctx.lineTo(lampX + 3, lampY + 4); ctx.lineTo(lampX + 8, lampY - 6); ctx.stroke();
      text(ctx, touch ? 'CIRCUITO FECHADO — lâmpada acesa' : 'CIRCUITO ABERTO — lâmpada apagada', lampX, lampY + 40, { align: 'center', weight: 800, color: touch ? C.ok : C.bad });
      // chama
      if (s.fire) drawFlame(ctx, x0 + Lpx * .5, y0 + 70, .9, sim.t);
      // indicador da ponta
      if (Math.abs(G.defl) > 1e-5){
        const restTipY = y0 + th;
        ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = C.muted; ctx.beginPath(); ctx.moveTo(x0, restTipY); ctx.lineTo(x0 + Lpx + 40, restTipY); ctx.stroke(); ctx.restore();
        text(ctx, `ponta: ${G.defl > 0 ? '↑' : '↓'} ${nf(Math.abs(G.defl) * 1000, 1)} mm`, x0 + Lpx + 14, tip[1] + (G.defl > 0 ? -8 : 18), { size: 12, weight: 700, color: G.defl > 0 ? C.hot : C.cold });
      }
      drawThermo(ctx, w - 30, 40, h - 190, s.T / 200, '');
      text(ctx, `${nf(s.T, 0)} °C`, w - 30, h - 112, { align: 'center', weight: 800, color: s.T >= 20 ? C.hot : C.cold });
    },
    readout(s, sim){
      const G = SIM_DEFS.bimetal.geometry(s), aT = MAT[s.top].a, aB = MAT[s.bot].a, gap = s.gap / 1000;
      const open = G.defl > gap;
      const dA = aB - aT;   // >0: a de baixo dilata mais -> sobe ao aquecer
      let trip = '—';
      if (dA > 0){ const k = 2 * gap / (G.L * G.L); const dT = k * 2 * 1e-3 / (3 * dA * 1e-6); trip = 20 + dT <= 200 ? `${nf(20 + dT, 0)} °C` : `> 200 °C`; }
      const lado = s.T > 20 ? (aT > aB ? `para o lado do <b>${MAT[s.bot].nome.toLowerCase()}</b> (para baixo)` : aT < aB ? `para o lado do <b>${MAT[s.top].nome.toLowerCase()}</b> (para cima)` : 'não curva')
        : s.T < 20 ? (aT > aB ? `para o lado do <b>${MAT[s.top].nome.toLowerCase()}</b> (para cima)` : aT < aB ? `para o lado do <b>${MAT[s.bot].nome.toLowerCase()}</b> (para baixo)` : 'não curva') : 'fica reta';
      const maior = aT > aB ? MAT[s.top].nome : MAT[s.bot].nome;
      return {
        kpis: [
          { l: 'Temperatura', v: `${nf(s.T, 0)} °C`, cls: s.T >= 20 ? 'hot' : 'cold' },
          { l: 'Δα (inferior − superior)', v: `${sgn(dA, 1)}×10⁻⁶ °C⁻¹` },
          { l: 'Deslocamento da ponta', v: `${G.defl >= 0 ? '↑' : '↓'} ${nf(Math.abs(G.defl) * 1000, 2)} mm` },
          { l: 'Desarma ao aquecer em', v: trip, cls: open ? 'hot' : 'ok' }
        ],
        calc: aT === aB
          ? `<ul><li>Os dois metais são iguais.</li><li>Dilatam igualmente: a lâmina <b>não curva</b>.</li><li>Uma lâmina bimetálica precisa de metais <b>diferentes</b>.</li></ul>`
          : `<ul><li>${s.T === 20 ? 'A 20 °C a lâmina está reta (foi soldada assim).' : `A lâmina curva-se ${lado}.`}</li>
              ${s.T > 20 ? `<li>Aquecimento: o <b>${maior.toLowerCase()}</b> (maior \\(\\alpha\\)) dilata mais.</li><li>Ele fica do lado <b>de fora</b> da curva.</li>` : s.T < 20 ? `<li>Resfriamento: o <b>${maior.toLowerCase()}</b> (maior \\(\\alpha\\)) contrai mais.</li><li>Ele fica do lado <b>de dentro</b> da curva.</li>` : ''}
              <li>O circuito abre quando a ponta sobe mais que o curso da mola (${nf(s.gap, 1)} mm).</li></ul>
             <p class="st">Curvatura (lâmina de 10 cm, camadas de 0,5 mm):</p><div class="eq">\\[\\kappa \\approx \\frac{3\\,(\\alpha_1-\\alpha_2)\\,\\Delta T}{2h}\\]</div>`
      };
    },
    note: 'Desenho em escala real no comprimento e no deslocamento da ponta; apenas a espessura das camadas foi ampliada. Experimente trocar as camadas de lugar.'
  };

  /* ---------------- inicialização ---------------- */
  window.initSims = function(){
    document.querySelectorAll('.sim[data-sim]').forEach(el => {
      const def = SIM_DEFS[el.dataset.sim];
      if (def && !el.dataset.ready){ el.dataset.ready = '1'; makeSim(el, def); }
    });
    requestAnimationFrame(t => { last = t; requestAnimationFrame(loop); });
  };
  window.SIMS = SIMS;
  // ferramentas reutilizadas pelas animações de Ondulatória
  window.SimKit = { nf, tn, sgn, clamp, lerp, mix, tempTint, text, arrow, dblArrow, drawThermo, drawFlame, roundRect, col, steps, ease, SIM_DEFS };
})();
