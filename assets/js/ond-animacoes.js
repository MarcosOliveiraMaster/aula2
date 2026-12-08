/* =========================================================
   Ondulatória — animações (Canvas, 60 FPS)
   Usa o motor de simuladores.js (window.SimKit).
   ========================================================= */
(function(){
  'use strict';
  const K = window.SimKit;
  if (!K) return;
  const { nf, clamp, text, arrow, dblArrow, roundRect, col, SIM_DEFS } = K;
  const DEG = Math.PI / 180;
  const TAU = Math.PI * 2;

  /* ---- mapa de cor para campos de onda: azul (vale) · branco · vermelho (crista) ---- */
  function fieldColor(v){
    // v em [-1, 1]
    v = clamp(v, -1, 1);
    if (v >= 0) return [255, Math.round(255 - 150 * v), Math.round(255 - 190 * v)];
    v = -v; return [Math.round(255 - 200 * v), Math.round(255 - 130 * v), 255];
  }

  /* Desenha um campo escalar f(x, y) em blocos de `cell` px usando um canvas auxiliar. */
  function drawField(ctx, x0, y0, w, h, cell, f){
    const nx = Math.ceil(w / cell), ny = Math.ceil(h / cell);
    if (!drawField.c || drawField.c.width !== nx || drawField.c.height !== ny){
      drawField.c = document.createElement('canvas'); drawField.c.width = nx; drawField.c.height = ny;
      drawField.cx = drawField.c.getContext('2d'); drawField.img = drawField.cx.createImageData(nx, ny);
    }
    const img = drawField.img, d = img.data;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++){
      const v = f(x0 + (i + .5) * cell, y0 + (j + .5) * cell);
      const k = (j * nx + i) * 4;
      if (v === null){ d[k] = d[k + 1] = d[k + 2] = 255; d[k + 3] = 255; continue; }
      const c = fieldColor(v); d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255;
    }
    drawField.cx.putImageData(img, 0, 0);
    ctx.save(); ctx.imageSmoothingEnabled = true;
    ctx.drawImage(drawField.c, x0, y0, nx * cell, ny * cell); ctx.restore();
  }

  function legendField(ctx, x, y){
    const C = col();
    [[1, 'crista'], [0, 'repouso'], [-1, 'vale']].forEach(([v, t], i) => {
      const c = fieldColor(v); ctx.fillStyle = `rgb(${c})`; ctx.strokeStyle = C.ink; ctx.lineWidth = 1;
      ctx.fillRect(x + i * 82, y, 14, 14); ctx.strokeRect(x + i * 82, y, 14, 14);
      text(ctx, t, x + i * 82 + 18, y + 12, { size: 12 });
    });
  }

  const playBtn = { type: 'buttons', buttons: [{ id: 'pause', toggle: true, value: false, labels: ['Pausar', 'Continuar'] }] };
  const advance = (s, dt) => { if (!s.pause) s.time = (s.time || 0) + dt; return true; };

  /* =========================================================
     0) CARACTERÍSTICAS DA ONDA
     ========================================================= */
  SIM_DEFS.onda = {
    title: 'Onda em uma corda: amplitude, comprimento de onda e frequência',
    aria: 'Onda senoidal animada com crista, vale, amplitude e comprimento de onda indicados',
    h: 360,
    controls: [
      { type: 'select', id: 'tipo', label: 'Tipo de onda', value: 'trans', options: [{ v: 'trans', t: 'Transversal (corda, luz)' }, { v: 'long', t: 'Longitudinal (som, mola)' }] },
      { type: 'range', id: 'A', label: 'Amplitude (A)', min: 10, max: 70, step: 1, value: 40, unit: 'u' },
      { type: 'range', id: 'lam', label: 'Comprimento de onda (λ)', min: 80, max: 320, step: 5, value: 200, unit: 'u' },
      { type: 'range', id: 'f', label: 'Frequência (f)', min: .2, max: 2, step: .05, value: .6, unit: 'Hz' },
      { type: 'toggle', id: 'marks', label: 'Mostrar crista, vale, A e λ', value: true },
      playBtn
    ],
    step: advance,
    draw(ctx, w, h, s){
      const C = col(), t = s.time || 0, k = TAU / s.lam, om = TAU * s.f;
      const y0 = h * .48, x0 = 20, x1 = w - 20;
      const y = x => -s.A * Math.sin(k * (x - x0) - om * t);
      // eixo
      ctx.strokeStyle = C.grid; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke(); ctx.setLineDash([]);
      // fonte (mão / oscilador)
      ctx.fillStyle = C.muted; ctx.fillRect(4, y0 + y(x0) - 12, 14, 24);
      if (s.tipo === 'trans'){
        ctx.strokeStyle = C.cold; ctx.lineWidth = 3; ctx.beginPath();
        for (let x = x0; x <= x1; x += 2){ const yy = y0 + y(x); x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
        ctx.stroke();
        // partícula acompanhada: só sobe e desce
        const xp = x0 + s.lam * 1.25;
        if (xp < x1){
          ctx.fillStyle = C.hot; ctx.beginPath(); ctx.arc(xp, y0 + y(xp), 7, 0, TAU); ctx.fill();
          ctx.save(); ctx.setLineDash([2, 3]); ctx.strokeStyle = C.hot; ctx.beginPath(); ctx.moveTo(xp, y0 - s.A - 6); ctx.lineTo(xp, y0 + s.A + 6); ctx.stroke(); ctx.restore();
          text(ctx, 'ponto da corda: só sobe e desce', xp + 10, y0 + s.A + 26, { size: 12, color: C.hot, weight: 700 });
        }
        if (s.marks){
          // crista e vale próximos (a partir da fase atual)
          const ph = om * t;
          const xc = x0 + ((ph + Math.PI / 2 * 3) % TAU + TAU) % TAU / k; // posição de uma crista (y mínimo na tela)
          const xcr = xc + s.lam <= x1 - 40 && xc < x0 + 30 ? xc + s.lam : xc;
          const xv = xcr + s.lam / 2 <= x1 ? xcr + s.lam / 2 : xcr - s.lam / 2;
          text(ctx, 'crista', xcr, y0 - s.A - 10, { align: 'center', weight: 800 });
          text(ctx, 'vale', xv, y0 + s.A + 20, { align: 'center', weight: 800 });
          // amplitude
          dblArrow(ctx, xcr, y0, xcr, y0 - s.A, C.hot, 2);
          text(ctx, 'A', xcr + 8, y0 - s.A / 2 + 4, { weight: 800, color: C.hot });
          // comprimento de onda (crista a crista)
          const xr = xcr + s.lam;
          if (xr <= x1){ dblArrow(ctx, xcr, 34, xr, 34, C.ink, 2); text(ctx, 'λ', (xcr + xr) / 2, 28, { align: 'center', weight: 800, size: 16 });
            ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = C.muted; [xcr, xr].forEach(x => { ctx.beginPath(); ctx.moveTo(x, 38); ctx.lineTo(x, y0 - s.A); ctx.stroke(); }); ctx.restore(); }
        }
      } else {
        // longitudinal: colunas de partículas deslocadas na direção de propagação
        const n = Math.floor((x1 - x0) / 9);
        for (let i = 0; i < n; i++){
          const xe = x0 + i * 9, dx = s.A * .35 * Math.sin(k * (xe - x0) - om * t);
          for (let j = -3; j <= 3; j++){
            const highlight = i === Math.round(s.lam * 1.25 / 9);
            ctx.fillStyle = highlight ? C.hot : C.cold;
            ctx.beginPath(); ctx.arc(xe + dx, y0 + j * 14, highlight ? 4 : 3, 0, TAU); ctx.fill();
          }
        }
        text(ctx, 'partícula destacada: vai e volta na direção da propagação', x0, y0 + 74, { size: 12, color: C.hot, weight: 700 });
        if (s.marks){
          const ph = om * t, xc = x0 + ((ph + Math.PI / 2) % TAU + TAU) % TAU / k; // compressão
          const xcr = xc < x0 + 20 ? xc + s.lam : xc;
          text(ctx, 'compressão', xcr, y0 - 56, { align: 'center', weight: 800 });
          if (xcr + s.lam / 2 < x1) text(ctx, 'rarefação', xcr + s.lam / 2, y0 + 62, { align: 'center', weight: 800 });
          if (xcr + s.lam <= x1){ dblArrow(ctx, xcr, 34, xcr + s.lam, 34, C.ink, 2); text(ctx, 'λ', xcr + s.lam / 2, 28, { align: 'center', weight: 800, size: 16 }); }
        }
      }
      arrow(ctx, w - 150, h - 22, w - 40, h - 22, C.ink, 2);
      text(ctx, 'propagação', w - 95, h - 30, { align: 'center', size: 12 });
    },
    readout(s){
      const v = s.lam * s.f, T = 1 / s.f;
      return {
        kpis: [
          { l: 'Amplitude A', v: `${nf(s.A, 0)} u` },
          { l: 'Comprimento de onda λ', v: `${nf(s.lam, 0)} u` },
          { l: 'Frequência f · Período T', v: `${nf(s.f, 2)} Hz · ${nf(T, 2)} s` },
          { l: 'Velocidade v = λ·f', v: `${nf(v, 0)} u/s`, cls: 'hot' }
        ],
        calc: `<ul>
          <li>Aumentar a <b>frequência</b> deixa a onda mais “apertada” só se a velocidade ficar fixa; aqui o simulador mostra a relação entre as grandezas.</li>
          <li>A <b>amplitude</b> não muda a velocidade nem o comprimento de onda: muda a <b>energia</b> transportada.</li>
          <li>A onda transporta <b>energia</b>, não matéria: o ponto destacado não viaja junto.</li></ul>
          <div class="st">Equação fundamental da ondulatória:</div><div class="eq">\\[v = \\lambda \\cdot f\\]</div>
          <div class="st">Período e frequência:</div><div class="eq">\\[T = \\frac{1}{f}\\]</div>`
      };
    },
    note: 'u = unidade de comprimento do desenho. Velocidade calculada só para mostrar a relação v = λ·f.'
  };

  /* =========================================================
     1) REFLEXÃO
     ========================================================= */
  SIM_DEFS.reflexao = {
    title: 'Reflexão: raio incidente, normal e raio refletido',
    aria: 'Raio de luz atingindo um espelho e refletindo com o mesmo ângulo',
    h: 360,
    controls: [
      { type: 'range', id: 'i', label: 'Ângulo de incidência (i)', min: 0, max: 85, step: 1, value: 40, unit: '°' },
      { type: 'select', id: 'sup', label: 'Superfície', value: 'lisa', options: [{ v: 'lisa', t: 'Lisa (espelho): reflexão regular' }, { v: 'rug', t: 'Rugosa (papel, parede): reflexão difusa' }] },
      { type: 'toggle', id: 'fr', label: 'Mostrar frentes de onda', value: true },
      playBtn
    ],
    init: () => ({ seeds: Array.from({ length: 9 }, () => Math.random() * 2 - 1) }),
    step: advance,
    draw(ctx, w, h, s){
      const C = col(), t = s.time || 0;
      const px = w / 2, py = h - 70, L = Math.min(h - 110, w * .42);
      const i = s.i * DEG;
      // espelho
      ctx.fillStyle = '#c9d3df'; ctx.fillRect(px - w * .4, py, w * .8, 10);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 1; ctx.strokeRect(px - w * .4, py, w * .8, 10);
      for (let x = px - w * .4; x < px + w * .4; x += 10){ ctx.beginPath(); ctx.moveTo(x, py + 10); ctx.lineTo(x + 8, py + 18); ctx.stroke(); }
      if (s.sup === 'rug'){ ctx.strokeStyle = C.ink; ctx.beginPath(); for (let x = px - w * .4; x <= px + w * .4; x += 6) ctx.lineTo(x, py - (Math.sin(x * .9) + Math.sin(x * .37)) * 2.2); ctx.stroke(); }
      // normal
      ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = C.muted; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py - L - 10); ctx.stroke(); ctx.restore();
      text(ctx, 'normal', px + 6, py - L - 2, { size: 12, color: C.muted });
      // raio incidente
      const ax = px - L * Math.sin(i), ay = py - L * Math.cos(i);
      arrow(ctx, ax, ay, px - (px - ax) * .45, py - (py - ay) * .45, C.hot, 3);
      ctx.strokeStyle = C.hot; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(px, py); ctx.stroke();
      // pulsos (luz andando)
      const pulse = (x1, y1, x2, y2, ph) => { for (let k = 0; k < 3; k++){ const u = ((t * .5 + k / 3 + ph) % 1); ctx.fillStyle = C.hot; ctx.beginPath(); ctx.arc(x1 + (x2 - x1) * u, y1 + (y2 - y1) * u, 4, 0, TAU); ctx.fill(); } };
      if (s.sup === 'lisa'){
        const bx = px + L * Math.sin(i), by = py - L * Math.cos(i);
        ctx.strokeStyle = C.cold; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(bx, by); ctx.stroke();
        arrow(ctx, px, py, px + (bx - px) * .6, py + (by - py) * .6, C.cold, 3);
        pulse(ax, ay, px, py, 0); ctx.fillStyle = C.cold; pulse.call(null, px, py, bx, by, .5);
        // frentes de onda (segmentos perpendiculares ao raio)
        if (s.fr){
          const wf = (x1, y1, x2, y2, color) => {
            const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
            for (let d = (t * 40) % 30; d < len; d += 30){ const cx = x1 + ux * d, cy = y1 + uy * d; ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - uy * 16, cy + ux * 16); ctx.lineTo(cx + uy * 16, cy - ux * 16); ctx.stroke(); }
          };
          wf(ax, ay, px, py, C.hot); wf(px, py, bx, by, C.cold);
        }
        // ângulos
        if (s.i > 2){
          ctx.lineWidth = 1.5; ctx.strokeStyle = C.hot; ctx.beginPath(); ctx.arc(px, py, 46, -Math.PI / 2 - i, -Math.PI / 2); ctx.stroke();
          ctx.strokeStyle = C.cold; ctx.beginPath(); ctx.arc(px, py, 54, -Math.PI / 2, -Math.PI / 2 + i); ctx.stroke();
        }
        text(ctx, `i = ${s.i}°`, px - 60 - 30 * Math.sin(i), py - 62, { weight: 800, color: C.hot, align: 'right' });
        text(ctx, `r = ${s.i}°`, px + 60 + 30 * Math.sin(i), py - 62, { weight: 800, color: C.cold });
      } else {
        pulse(ax, ay, px, py, 0);
        s.seeds.forEach((sd, k) => {
          const a = clamp(sd * 80, -85, 85) * DEG, bx = px + L * .8 * Math.sin(a), by = py - L * .8 * Math.cos(a);
          ctx.strokeStyle = C.cold; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(bx, by); ctx.stroke();
          arrow(ctx, px, py, px + (bx - px) * .7, py + (by - py) * .7, C.cold, 2);
        });
        text(ctx, 'luz espalhada em várias direções', px, 24, { align: 'center', weight: 800, color: C.cold });
      }
      text(ctx, s.sup === 'lisa' ? 'espelho plano' : 'superfície rugosa', px - w * .4, py + 36, { size: 12, weight: 700 });
    },
    readout(s){
      return {
        kpis: [
          { l: 'Ângulo de incidência', v: `${s.i}°`, cls: 'hot' },
          { l: 'Ângulo de reflexão', v: s.sup === 'lisa' ? `${s.i}°` : 'vários', cls: 'cold' },
          { l: 'Velocidade, frequência e λ', v: 'não mudam', cls: 'ok' },
          { l: 'Meio de propagação', v: 'o mesmo' }
        ],
        calc: `<ul>
          <li>Os ângulos são medidos a partir da <b>normal</b> (reta perpendicular à superfície).</li>
          <li>Raio incidente, normal e raio refletido ficam no <b>mesmo plano</b>.</li>
          <li>Superfície rugosa: cada pedacinho tem uma normal diferente → <b>reflexão difusa</b>. É ela que nos permite ver os objetos.</li></ul>
          <div class="st">Lei da reflexão:</div><div class="eq">\\[i = r\\]</div>`
      };
    }
  };

  /* =========================================================
     2) REFRAÇÃO — frentes de onda passando para outro meio
     ========================================================= */
  const MEIOS = { ar: ['Ar', 1.00], agua: ['Água', 1.33], vidro: ['Vidro', 1.50], diamante: ['Diamante', 2.42] };
  const meioOpts = Object.keys(MEIOS).map(k => ({ v: k, t: `${MEIOS[k][0]} (n = ${nf(MEIOS[k][1], 2)})` }));
  SIM_DEFS.refracao = {
    title: 'Refração: a onda muda de meio, de velocidade e de direção',
    aria: 'Frentes de onda passando de um meio para outro; no meio mais refringente ficam mais próximas e o raio se aproxima da normal',
    h: 400,
    controls: [
      { type: 'select', id: 'm1', label: 'Meio 1 (em cima)', value: 'ar', options: meioOpts },
      { type: 'select', id: 'm2', label: 'Meio 2 (embaixo)', value: 'agua', options: meioOpts },
      { type: 'range', id: 'i', label: 'Ângulo de incidência (i)', min: 0, max: 80, step: 1, value: 40, unit: '°' },
      playBtn
    ],
    step: advance,
    draw(ctx, w, h, s, sim){
      const C = col(), t = s.time || 0;
      const n1 = MEIOS[s.m1][1], n2 = MEIOS[s.m2][1];
      const by = Math.round(h * .5), px = w / 2;
      const i = s.i * DEG, sr = n1 / n2 * Math.sin(i), tir = sr > 1;
      const r = tir ? 0 : Math.asin(sr);
      const lam1 = 46, k1 = TAU / lam1, k2 = k1 * n2 / n1, om = TAU * .7;
      const d1 = [Math.sin(i), Math.cos(i)], d2 = [Math.sin(r), Math.cos(r)];
      const cell = w < 560 ? 5 : 4;
      drawField(ctx, 0, 0, w, h, cell, (x, y) => {
        const X = x - px, Y = y - by;
        if (Y < 0) return .9 * Math.cos(k1 * (d1[0] * X + d1[1] * Y) - om * t);
        if (tir) return null;
        return .9 * Math.cos(k2 * (d2[0] * X + d2[1] * Y) - om * t);
      });
      // fronteira
      ctx.fillStyle = C.ink; ctx.fillRect(0, by - 1, w, 2);
      text(ctx, `Meio 1: ${MEIOS[s.m1][0]} (n = ${nf(n1, 2)})`, 12, 22, { weight: 800 });
      text(ctx, `Meio 2: ${MEIOS[s.m2][0]} (n = ${nf(n2, 2)})`, 12, by + 24, { weight: 800 });
      // normal
      ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(px, 40); ctx.lineTo(px, h - 10); ctx.stroke(); ctx.restore();
      const L = Math.min(by - 40, w * .35);
      // raios
      const ax = px - L * Math.sin(i), ay = by - L * Math.cos(i);
      ctx.strokeStyle = '#000'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(px, by); ctx.stroke();
      arrow(ctx, ax, ay, px - (px - ax) * .4, by - (by - ay) * .4, '#000', 3);
      if (tir){
        const bx = px + L * Math.sin(i), byy = by - L * Math.cos(i);
        ctx.beginPath(); ctx.moveTo(px, by); ctx.lineTo(bx, byy); ctx.stroke(); arrow(ctx, px, by, px + (bx - px) * .6, by + (byy - by) * .6, '#000', 3);
        roundRect(ctx, px + 20, by + 30, 250, 52, 4); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = C.bad; ctx.stroke();
        text(ctx, 'REFLEXÃO TOTAL', px + 32, by + 52, { weight: 800, color: C.bad });
        text(ctx, 'a luz não passa para o meio 2', px + 32, by + 72, { size: 12 });
      } else {
        const bx = px + L * Math.sin(r), byy = by + L * Math.cos(r);
        ctx.beginPath(); ctx.moveTo(px, by); ctx.lineTo(bx, byy); ctx.stroke(); arrow(ctx, px, by, px + (bx - px) * .6, by + (byy - by) * .6, '#000', 3);
        if (s.i > 2){
          ctx.lineWidth = 2; ctx.strokeStyle = '#000'; ctx.beginPath(); ctx.arc(px, by, 40, -Math.PI / 2 - i, -Math.PI / 2); ctx.stroke();
          ctx.beginPath(); ctx.arc(px, by, 40, Math.PI / 2 - r, Math.PI / 2); ctx.stroke();
        }
        text(ctx, `i = ${nf(s.i, 0)}°`, px - 50, by - 46, { weight: 800, align: 'right' });
        text(ctx, `r = ${nf(r / DEG, 0)}°`, px - 48, by + 60, { weight: 800, align: 'right' });
      }
      legendField(ctx, w - 260, h - 24);
    },
    readout(s){
      const n1 = MEIOS[s.m1][1], n2 = MEIOS[s.m2][1], sr = n1 / n2 * Math.sin(s.i * DEG), tir = sr > 1;
      const r = tir ? null : Math.asin(sr) / DEG;
      const dir = n2 > n1 ? 'se <b>aproxima</b> da normal' : n2 < n1 ? 'se <b>afasta</b> da normal' : 'não desvia';
      return {
        kpis: [
          { l: 'Ângulo de refração', v: tir ? 'não há (reflexão total)' : `${nf(r, 1)}°`, cls: tir ? 'hot' : '' },
          { l: 'Velocidade no meio 2', v: n2 > n1 ? 'menor' : n2 < n1 ? 'maior' : 'igual', cls: 'cold' },
          { l: 'Comprimento de onda no meio 2', v: n2 > n1 ? 'menor' : n2 < n1 ? 'maior' : 'igual', cls: 'cold' },
          { l: 'Frequência', v: 'não muda', cls: 'ok' }
        ],
        calc: `<ul>
          <li>${n2 > n1 ? 'O meio 2 é <b>mais refringente</b>: a onda fica <b>mais lenta</b> e as frentes de onda ficam <b>mais próximas</b>.' : n2 < n1 ? 'O meio 2 é <b>menos refringente</b>: a onda fica <b>mais rápida</b> e as frentes de onda ficam <b>mais afastadas</b>.' : 'Mesmo índice: nada muda.'}</li>
          <li>O raio ${dir}.</li>
          <li>Com incidência perpendicular (i = 0°) a velocidade muda, mas a direção não.</li>
          ${n1 > n2 ? '<li>Do meio mais refringente para o menos refringente, acima do <b>ângulo limite</b> ocorre <b>reflexão total</b> (fibra óptica).</li>' : ''}</ul>
          <div class="st">Índice de refração:</div><div class="eq">\\[n = \\frac{c}{v}\\]</div>
          <div class="st">Lei de Snell-Descartes:</div><div class="eq">\\[n_1 \\sin i = n_2 \\sin r\\]</div>`
      };
    },
    note: 'Cores: vermelho = crista, azul = vale. Repare que as frentes de onda não se “quebram” na fronteira: a frequência é a mesma nos dois meios.'
  };

  /* =========================================================
     3) INTERFERÊNCIA — duas fontes
     ========================================================= */
  SIM_DEFS.interferencia = {
    title: 'Interferência de ondas de duas fontes (cuba de ondas)',
    aria: 'Duas fontes produzindo ondas circulares que se somam formando regiões de reforço e de cancelamento',
    h: 400,
    controls: [
      { type: 'range', id: 'd', label: 'Distância entre as fontes', min: 20, max: 200, step: 2, value: 110, unit: 'u' },
      { type: 'range', id: 'lam', label: 'Comprimento de onda (λ)', min: 20, max: 70, step: 1, value: 36, unit: 'u' },
      { type: 'select', id: 'fase', label: 'Fontes', value: 'em', options: [{ v: 'em', t: 'Em fase (sobem juntas)' }, { v: 'op', t: 'Em oposição de fase' }] },
      { type: 'select', id: 'modo', label: 'Mostrar', value: 'onda', options: [{ v: 'onda', t: 'Ondas em movimento' }, { v: 'amp', t: 'Mapa de reforço e cancelamento' }] },
      playBtn
    ],
    step: advance,
    draw(ctx, w, h, s){
      const C = col(), t = s.time || 0, k = TAU / s.lam, om = TAU * .8;
      const sx = 40, s1y = h / 2 - s.d / 2, s2y = h / 2 + s.d / 2, ph2 = s.fase === 'op' ? Math.PI : 0;
      const cell = w < 560 ? 5 : 4;
      drawField(ctx, 0, 0, w, h, cell, (x, y) => {
        const r1 = Math.hypot(x - sx, y - s1y) + 1, r2 = Math.hypot(x - sx, y - s2y) + 1;
        if (s.modo === 'amp'){
          const a = Math.abs(Math.cos((k * (r1 - r2) - ph2) / 2));
          return a * 2 - 1;
        }
        const a1 = Math.cos(k * r1 - om * t) / Math.sqrt(r1 / 40 + 1), a2 = Math.cos(k * r2 - om * t + ph2) / Math.sqrt(r2 / 40 + 1);
        return (a1 + a2) * .75;
      });
      [[s1y, 'F₁'], [s2y, 'F₂']].forEach(([yy, l]) => { ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(sx, yy, 6, 0, TAU); ctx.fill(); text(ctx, l, sx - 26, yy + 5, { weight: 800 }); });
      if (s.modo === 'amp'){
        roundRect(ctx, w - 300, h - 34, 290, 26, 4); ctx.fillStyle = '#fff'; ctx.fill();
        const c1 = fieldColor(1), c2 = fieldColor(-1);
        ctx.fillStyle = `rgb(${c1})`; ctx.fillRect(w - 292, h - 28, 14, 14); text(ctx, 'reforço (construtiva)', w - 274, h - 16, { size: 12 });
        ctx.fillStyle = `rgb(${c2})`; ctx.fillRect(w - 140, h - 28, 14, 14); text(ctx, 'cancelamento', w - 122, h - 16, { size: 12 });
      } else legendField(ctx, w - 260, h - 24);
    },
    readout(s){
      return {
        kpis: [
          { l: 'Distância entre fontes', v: `${s.d} u` },
          { l: 'Comprimento de onda', v: `${s.lam} u` },
          { l: 'Linhas de reforço', v: s.d / s.lam > 3 ? 'muitas, próximas' : 'poucas, afastadas' },
          { l: 'Fontes', v: s.fase === 'em' ? 'em fase' : 'em oposição', cls: s.fase === 'em' ? 'ok' : 'hot' }
        ],
        calc: `<ul>
          <li><b>Construtiva:</b> crista encontra crista (ou vale com vale) → amplitude aumenta.</li>
          <li><b>Destrutiva:</b> crista encontra vale → as ondas se cancelam.</li>
          <li>Depois do encontro, cada onda segue igual: elas <b>não se destroem</b> (princípio da superposição).</li>
          <li>Com as fontes em oposição de fase, as regiões de reforço e cancelamento <b>trocam de lugar</b>.</li></ul>
          <div class="st">Superposição (onda resultante = soma das ondas):</div><div class="eq">\\[y = y_1 + y_2\\]</div>`
      };
    },
    note: 'Use “Mapa de reforço e cancelamento” para ver as linhas nodais (azul), onde a água fica parada.'
  };

  /* =========================================================
     4) DIFRAÇÃO — onda plana passando por fenda(s)
     ========================================================= */
  SIM_DEFS.difracao = {
    title: 'Difração: a onda contorna obstáculos e se abre ao passar por fendas',
    aria: 'Ondas planas chegando a uma barreira com fenda; atrás dela a onda se espalha',
    h: 400,
    controls: [
      { type: 'range', id: 'a', label: 'Largura da fenda (a)', min: 10, max: 220, step: 2, value: 40, unit: 'u' },
      { type: 'range', id: 'lam', label: 'Comprimento de onda (λ)', min: 16, max: 70, step: 1, value: 40, unit: 'u' },
      { type: 'select', id: 'nf', label: 'Barreira', value: '1', options: [{ v: '1', t: 'Uma fenda' }, { v: '2', t: 'Duas fendas (Young)' }] },
      playBtn
    ],
    step: advance,
    draw(ctx, w, h, s){
      const C = col(), t = s.time || 0, k = TAU / s.lam, om = TAU * .8;
      const bx = Math.round(w * .3), cy = h / 2;
      const slits = s.nf === '2' ? [cy - 60, cy + 60] : [cy];
      const a = s.nf === '2' ? Math.min(s.a, 100) : s.a;
      const src = [];
      slits.forEach(c => { const n = Math.max(1, Math.round(a / (s.lam / 4))); for (let q = 0; q < n; q++) src.push(c - a / 2 + (n === 1 ? a / 2 : a * q / (n - 1))); });
      const norm = 1 / src.length;
      const cell = w < 560 ? 6 : 5;
      drawField(ctx, 0, 0, w, h, cell, (x, y) => {
        if (x < bx) return .85 * Math.cos(k * (x - bx) - om * t);
        let sum = 0;
        for (let q = 0; q < src.length; q++){ const r = Math.hypot(x - bx, y - src[q]) + .5; sum += Math.cos(k * r - om * t); }
        const r0 = x - bx + 1;
        return clamp(sum * norm * 1.6 / Math.sqrt(1 + r0 / 120), -1, 1);
      });
      // barreira
      ctx.fillStyle = '#333';
      let yPrev = 0;
      slits.forEach(c => { ctx.fillRect(bx - 4, yPrev, 8, c - a / 2 - yPrev); yPrev = c + a / 2; });
      ctx.fillRect(bx - 4, yPrev, 8, h - yPrev);
      dblArrow(ctx, bx + 16, slits[0] - a / 2, bx + 16, slits[0] + a / 2, '#000', 2);
      text(ctx, 'a', bx + 22, slits[0] + 5, { weight: 800 });
      text(ctx, 'onda plana', 14, 22, { weight: 800 });
      arrow(ctx, 14, 36, 90, 36, '#000', 2);
      legendField(ctx, w - 260, h - 24);
    },
    readout(s){
      const ratio = s.a / s.lam;
      const forte = ratio <= 1.5, fraca = ratio > 4;
      return {
        kpis: [
          { l: 'Fenda (a)', v: `${s.a} u` },
          { l: 'Comprimento de onda (λ)', v: `${s.lam} u` },
          { l: 'Comparação a e λ', v: forte ? 'a ≈ λ ou menor' : fraca ? 'a ≫ λ' : 'a pouco maior que λ' },
          { l: 'Difração', v: forte ? 'intensa' : fraca ? 'pequena' : 'moderada', cls: forte ? 'hot' : fraca ? 'cold' : '' }
        ],
        calc: `<ul>
          <li>A difração é <b>mais intensa</b> quando a fenda (ou obstáculo) tem tamanho <b>próximo ao comprimento de onda</b>.</li>
          <li>Fenda muito maior que \\(\\lambda\\): a onda passa quase em linha reta.</li>
          <li>Por isso ouvimos uma pessoa atrás do muro (som: \\(\\lambda\\) de centímetros a metros) mas não a vemos (luz: \\(\\lambda\\) de centenas de nanômetros).</li>
          ${s.nf === '2' ? '<li>Com duas fendas, as ondas que se abrem em cada fenda <b>interferem</b>: é o experimento de Young.</li>' : ''}</ul>
          <div class="st">Condição para difração intensa:</div><div class="eq">\\[a \\approx \\lambda\\]</div>`
      };
    },
    note: 'Modelo de Huygens: cada ponto da fenda funciona como uma nova fonte de ondas.'
  };

  /* =========================================================
     5) POLARIZAÇÃO — dois polarizadores
     ========================================================= */
  SIM_DEFS.polarizacao = {
    title: 'Polarização: filtros que deixam passar só uma direção de vibração',
    aria: 'Luz não polarizada passando por um polarizador e depois por um analisador que pode ser girado',
    h: 380,
    controls: [
      { type: 'select', id: 'tipo', label: 'Tipo de onda', value: 'luz', options: [{ v: 'luz', t: 'Luz (transversal)' }, { v: 'som', t: 'Som (longitudinal)' }] },
      { type: 'range', id: 'th', label: 'Ângulo do 2º filtro (analisador)', min: 0, max: 90, step: 1, value: 30, unit: '°',
        hint: 'O 1º filtro deixa passar só a vibração vertical.' },
      playBtn
    ],
    step: advance,
    draw(ctx, w, h, s){
      const C = col(), t = s.time || 0;
      const cy = h * .5, P = (x, yv, zv) => [x + zv * .45, cy - yv - zv * .3];
      const x0 = 30, xp1 = w * .36, xp2 = w * .66, x3 = w - 40;
      const th = s.th * DEG, lam = 70, k = TAU / lam, om = TAU * .9, A = 46;
      // eixo
      ctx.strokeStyle = C.grid; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, cy); ctx.lineTo(x3, cy); ctx.stroke();
      const filtro = (x, ang, label) => {
        // disco em perspectiva com fendas na direção ang (0 = vertical)
        ctx.save(); ctx.translate(x, cy); ctx.transform(1, -.3 * .0, .45 * 0, 1, 0, 0);
        ctx.fillStyle = 'rgba(120,130,150,.18)'; ctx.strokeStyle = C.ink; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(0, 0, 24, 74, 0, 0, TAU); ctx.fill(); ctx.stroke();
        ctx.rotate(-ang); ctx.strokeStyle = C.ink; ctx.lineWidth = 1;
        if (s.tipo === 'luz') for (let q = -3; q <= 3; q++){ ctx.beginPath(); ctx.moveTo(q * 5, -40); ctx.lineTo(q * 5, 40); ctx.stroke(); }
        ctx.restore();
        text(ctx, label, x, cy + 98, { align: 'center', weight: 800, size: 13 });
      };
      if (s.tipo === 'luz'){
        // trecho 1: não polarizada (várias direções)
        for (let q = 0; q < 6; q++){
          const a = q * Math.PI / 6 + t * .3;
          ctx.strokeStyle = `rgba(179,38,30,${.35 + .1 * (q % 2)})`; ctx.lineWidth = 2; ctx.beginPath();
          for (let x = x0; x <= xp1; x += 3){ const u = A * Math.sin(k * x - om * t + q); const p = P(x, u * Math.cos(a), u * Math.sin(a)); x === x0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); }
          ctx.stroke();
        }
        // trecho 2: vertical
        ctx.strokeStyle = C.hot; ctx.lineWidth = 3; ctx.beginPath();
        for (let x = xp1; x <= xp2; x += 3){ const u = A * .72 * Math.sin(k * x - om * t); const p = P(x, u, 0); x === xp1 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); }
        ctx.stroke();
        // trecho 3: na direção do analisador, amplitude cos θ
        const A3 = A * .72 * Math.cos(th);
        ctx.strokeStyle = C.cold; ctx.lineWidth = 3; ctx.beginPath();
        for (let x = xp2; x <= x3 - 40; x += 3){ const u = A3 * Math.sin(k * x - om * t); const p = P(x, u * Math.cos(th), -u * Math.sin(th)); x === xp2 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); }
        ctx.stroke();
        filtro(xp1, 0, '1º filtro (vertical)'); filtro(xp2, th, `2º filtro (${s.th}°)`);
        // tela iluminada
        const I = Math.cos(th) ** 2;
        ctx.fillStyle = `rgba(255,214,60,${.1 + .9 * I})`; ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5;
        ctx.fillRect(x3 - 18, cy - 70, 22, 140); ctx.strokeRect(x3 - 18, cy - 70, 22, 140);
        text(ctx, 'tela', x3 - 7, cy + 98, { align: 'center', weight: 800, size: 13 });
        text(ctx, 'não polarizada', (x0 + xp1) / 2, 30, { align: 'center', weight: 700, size: 12 });
        text(ctx, 'polarizada (vertical)', (xp1 + xp2) / 2, 30, { align: 'center', weight: 700, size: 12 });
        text(ctx, s.th >= 89 ? 'bloqueada!' : 'polarizada', (xp2 + x3) / 2, 30, { align: 'center', weight: 700, size: 12, color: s.th >= 89 ? C.bad : C.ink });
      } else {
        // som: ondas longitudinais passam igual
        for (let x = x0; x <= x3 - 30; x += 8){
          const dx = 6 * Math.sin(k * x - om * t);
          for (let j = -3; j <= 3; j++){ ctx.fillStyle = C.cold; ctx.beginPath(); ctx.arc(x + dx, cy + j * 12, 2.5, 0, TAU); ctx.fill(); }
        }
        filtro(xp1, 0, '1º filtro'); filtro(xp2, th, '2º filtro');
        text(ctx, 'o som (longitudinal) passa igual pelos filtros: não pode ser polarizado', w / 2, 30, { align: 'center', weight: 800, size: 13, color: C.bad });
      }
    },
    readout(s){
      const I = Math.cos(s.th * DEG) ** 2;
      return {
        kpis: s.tipo === 'luz' ? [
          { l: 'Após o 1º filtro', v: '50% da luz' },
          { l: 'Ângulo entre filtros', v: `${s.th}°` },
          { l: 'Após o 2º filtro', v: `${nf(50 * I, 0)}% da luz`, cls: 'hot' },
          { l: 'Filtros cruzados (90°)', v: 'bloqueiam tudo', cls: 'cold' }
        ] : [
          { l: 'Tipo de onda', v: 'longitudinal' },
          { l: 'Polarização', v: 'impossível', cls: 'hot' },
          { l: 'Ângulo do 2º filtro', v: `${s.th}°` },
          { l: 'Efeito dos filtros', v: 'nenhum' }
        ],
        calc: `<ul>
          <li>Polarizar = deixar a onda vibrando em <b>uma só direção</b>.</li>
          <li>Só <b>ondas transversais</b> podem ser polarizadas. A luz pode; o som (longitudinal) não.</li>
          <li>Girando o 2º filtro, a luz que passa diminui; a <b>90°</b> (filtros cruzados) ela é bloqueada.</li>
          <li>Aplicações: óculos de sol polarizados, telas LCD, fotografia, cinema 3D.</li></ul>
          <div class="st">Lei de Malus (intensidade após o 2º filtro):</div><div class="eq">\\[I = I_0 \\cos^2\\theta\\]</div>`
      };
    }
  };
})();
