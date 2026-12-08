/* =========================================================
   Ondulatória — esquemas em SVG (teoria e questões)
   Adiciona funções em window.FIG (renderizadas por renderStaticFigs).
   ========================================================= */
(function(){
  'use strict';
  let n = 0;
  const svg = (w, h, body, label) => {
    const id = ++n;
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="oa${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker>
        <marker id="oh${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="hot"/></marker>
        <marker id="oc${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="cold"/></marker>
        <pattern id="oht${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" stroke-opacity=".45" stroke-width="2"/></pattern>
      </defs>${body.replace(/#A\b/g, `#oa${id}`).replace(/#AH\b/g, `#oh${id}`).replace(/#AC\b/g, `#oc${id}`).replace(/#HT\b/g, `#oht${id}`)}</svg>`;
  };
  const line = (x1, y1, x2, y2, o = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="1.6" ${o}/>`;
  const arrowL = (x1, y1, x2, y2, cls = '', mk = 'A', w = 2.2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${cls ? `class="${cls}"` : 'stroke="currentColor"'} stroke-width="${w}" marker-end="url(#${mk})"/>`;
  const dim = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="1.5" marker-start="url(#A)" marker-end="url(#A)"/>`;
  const T = (x, y, s, o = '') => `<text x="${x}" y="${y}" font-size="13" ${o}>${s}</text>`;
  const sine = (x0, x1, y0, A, lam, ph = 0) => { let d = ''; for (let x = x0; x <= x1; x += 3){ const y = y0 - A * Math.sin(2 * Math.PI * (x - x0) / lam + ph); d += (x === x0 ? 'M' : 'L') + x + ',' + y.toFixed(1); } return d; };

  const F = window.FIG = window.FIG || {};

  /* ---------- características ---------- */
  F.ondaRotulada = (o = {}) => {
    const L = o.letras; // usa letras em vez de nomes
    const lab = (txt, ltr) => L ? ltr : txt;
    return svg(480, 200, `
      ${line(30, 100, 460, 100, 'stroke-dasharray="4 4" stroke-opacity=".5"')}
      <path d="${sine(30, 460, 100, 50, 160)}" fill="none" class="s-cold" stroke-width="3"/>
      ${T(70, 40, lab('crista', 'X'), 'font-weight="700" text-anchor="middle"')}
      ${T(150, 172, lab('vale', 'Y'), 'font-weight="700" text-anchor="middle"')}
      ${dim(70, 22, 230, 22)}${T(150, 16, lab('λ', 'Z'), 'font-weight="700" text-anchor="middle" font-size="15"')}
      ${line(70, 26, 70, 50, 'stroke-dasharray="3 3"')}${line(230, 26, 230, 50, 'stroke-dasharray="3 3"')}
      ${dim(300, 100, 300, 50)}${T(308, 80, lab('A', 'W'), 'font-weight="700" font-size="15"')}
      ${arrowL(380, 180, 460, 180)}${T(420, 174, 'propagação', 'text-anchor="middle" font-size="11"')}`,
      'Onda com crista, vale, comprimento de onda e amplitude');
  };

  F.transLong = () => svg(480, 210, `
      ${T(10, 20, 'Transversal (corda)', 'font-weight="700"')}
      <path d="${sine(20, 440, 60, 26, 120)}" fill="none" class="s-cold" stroke-width="3"/>
      ${arrowL(380, 100, 460, 100)}${T(300, 104, 'propagação →', 'font-size="11"')}
      <line x1="140" y1="34" x2="140" y2="86" class="s-hot" stroke-width="2" marker-start="url(#AH)" marker-end="url(#AH)"/>
      ${T(148, 40, 'vibração', 'class="hot" font-size="11" font-weight="700"')}
      ${T(10, 128, 'Longitudinal (som, mola)', 'font-weight="700"')}
      ${Array.from({ length: 48 }, (_, i) => { const x = 20 + i * 9 + 6 * Math.sin(i * .55); return `<line x1="${x.toFixed(1)}" y1="145" x2="${x.toFixed(1)}" y2="185" stroke="currentColor" stroke-width="1.6"/>`; }).join('')}
      <line x1="120" y1="198" x2="170" y2="198" class="s-hot" stroke-width="2" marker-start="url(#AH)" marker-end="url(#AH)"/>
      ${T(176, 202, 'vibração na mesma direção da propagação', 'class="hot" font-size="11" font-weight="700"')}`,
    'Onda transversal em uma corda e longitudinal em uma mola');

  F.duasOndas = () => svg(480, 210, `
      ${T(10, 18, 'Onda 1', 'font-weight="700"')}
      <path d="${sine(20, 460, 60, 30, 140)}" fill="none" class="s-cold" stroke-width="3"/>
      ${T(10, 118, 'Onda 2', 'font-weight="700"')}
      <path d="${sine(20, 460, 160, 30, 70)}" fill="none" class="s-hot" stroke-width="3"/>
      ${line(20, 205, 460, 205, 'stroke-opacity=".3"')}`, 'Duas ondas com mesma amplitude e comprimentos de onda diferentes');

  /* ---------- reflexão ---------- */
  F.reflexaoRaio = (o = {}) => svg(480, 220, `
      <rect x="60" y="170" width="360" height="10" class="metal3" stroke="currentColor"/>
      <rect x="60" y="180" width="360" height="10" fill="url(#HT)"/>
      ${line(240, 170, 240, 20, 'stroke-dasharray="6 5"')}${T(246, 30, 'normal', 'font-size="11"')}
      ${arrowL(110, 40, 238, 168, 's-hot', 'AH', 3)}
      ${arrowL(240, 170, 370, 40, 's-cold', 'AC', 3)}
      ${T(196, 120, o.i || 'i', 'font-weight="700" class="hot"')}${T(262, 120, o.r || 'r', 'font-weight="700" class="cold"')}
      ${T(90, 36, 'raio incidente', 'font-size="11" class="hot" font-weight="700"')}${T(340, 36, 'raio refletido', 'font-size="11" class="cold" font-weight="700"')}
      ${T(240, 208, 'espelho plano', 'text-anchor="middle" font-size="12"')}`, 'Raio incidente e refletido em um espelho plano');

  F.difusa = () => svg(480, 190, `
      ${T(110, 18, 'Superfície lisa', 'text-anchor="middle" font-weight="700"')}
      <rect x="20" y="140" width="180" height="8" class="metal3" stroke="currentColor"/>
      ${[0, 1, 2].map(k => arrowL(40 + k * 20, 40, 90 + k * 20, 138, 's-hot', 'AH', 2) + arrowL(90 + k * 20, 140, 140 + k * 20, 42, 's-cold', 'AC', 2)).join('')}
      ${T(360, 18, 'Superfície rugosa', 'text-anchor="middle" font-weight="700"')}
      <path d="M270,144 l12,-8 l10,10 l14,-10 l10,8 l14,-12 l12,12 l14,-8 l12,8 l14,-10 l12,8 l14,-6 l10,8" fill="none" stroke="currentColor" stroke-width="2"/>
      ${[0, 1, 2].map(k => arrowL(290 + k * 20, 40, 330 + k * 20, 136, 's-hot', 'AH', 2)).join('')}
      ${arrowL(330, 136, 280, 70, 's-cold', 'AC', 2)}${arrowL(350, 136, 380, 50, 's-cold', 'AC', 2)}${arrowL(370, 136, 450, 110, 's-cold', 'AC', 2)}
      ${T(110, 176, 'reflexão regular', 'text-anchor="middle" font-size="12"')}${T(360, 176, 'reflexão difusa', 'text-anchor="middle" font-size="12"')}`,
    'Reflexão regular numa superfície lisa e difusa numa rugosa');

  F.eco = () => svg(480, 170, `
      <circle cx="60" cy="70" r="14" fill="none" stroke="currentColor" stroke-width="2"/><line x1="60" y1="84" x2="60" y2="130" stroke="currentColor" stroke-width="2"/>
      ${[0, 1, 2].map(k => `<path d="M${90 + k * 14},${50 - k * 4} q10,20 0,40" fill="none" class="s-hot" stroke-width="2"/>`).join('')}
      ${arrowL(130, 60, 400, 60, 's-hot', 'AH', 2)}${arrowL(400, 90, 130, 90, 's-cold', 'AC', 2)}
      <rect x="410" y="10" width="50" height="140" fill="url(#HT)" stroke="currentColor"/>
      ${T(270, 52, 'som de ida', 'text-anchor="middle" font-size="12" class="hot" font-weight="700"')}${T(270, 112, 'som de volta', 'text-anchor="middle" font-size="12" class="cold" font-weight="700"')}
      ${T(435, 165, 'paredão', 'text-anchor="middle" font-size="12"')}`, 'Som indo até um paredão e voltando');

  /* ---------- refração ---------- */
  F.refracaoRaio = (o = {}) => svg(480, 230, `
      <rect x="20" y="115" width="440" height="105" fill="#d4ecf7" fill-opacity=".7"/>
      ${line(20, 115, 460, 115)}
      ${line(240, 10, 240, 220, 'stroke-dasharray="6 5"')}
      ${arrowL(130, 20, 238, 113, 's-hot', 'AH', 3)}
      ${o.desvio === 'afasta' ? arrowL(240, 115, 380, 205, 's-cold', 'AC', 3) : arrowL(240, 115, 300, 215, 's-cold', 'AC', 3)}
      ${T(30, 30, o.m1 || 'meio 1: ar', 'font-weight="700"')}${T(30, 140, o.m2 || 'meio 2: água', 'font-weight="700"')}
      ${T(212, 80, 'i', 'font-weight="700" class="hot"')}${T(252, 170, 'r', 'font-weight="700" class="cold"')}
      ${T(246, 22, 'normal', 'font-size="11"')}`, 'Raio de luz passando do ar para a água e se aproximando da normal');

  F.frentes = () => svg(480, 220, `
      <rect x="20" y="110" width="440" height="100" fill="#d4ecf7" fill-opacity=".7"/>
      ${line(20, 110, 460, 110)}
      ${[0, 1, 2, 3, 4].map(k => line(40 + k * 44, 30, 40 + k * 44 + 10, 104, 'class="s-hot" stroke-width="3"')).join('')}
      ${[0, 1, 2, 3, 4, 5, 6].map(k => line(260 + k * 26, 116, 260 + k * 26 + 6, 200, 'class="s-cold" stroke-width="3"')).join('')}
      ${dim(40, 22, 84, 22)}${T(62, 16, 'λ₁', 'text-anchor="middle" font-weight="700"')}
      ${dim(260, 212, 286, 212)}${T(300, 216, 'λ₂', 'font-weight="700"')}
      ${T(300, 40, 'meio 1 (rápido)', 'font-size="12" font-weight="700"')}${T(30, 140, 'meio 2 (lento)', 'font-size="12" font-weight="700"')}`,
    'Frentes de onda mais próximas no meio mais lento');

  F.canudo = () => svg(480, 210, `
      <path d="M170,40 L180,190 L300,190 L310,40" fill="none" stroke="#4f88a8" stroke-width="3"/>
      <rect x="176" y="90" width="128" height="98" fill="#d4ecf7" fill-opacity=".8"/>
      ${line(176, 90, 304, 90, 'stroke="#4f88a8"')}
      <line x1="140" y1="20" x2="232" y2="90" stroke="#c98a4b" stroke-width="8" stroke-linecap="round"/>
      <line x1="232" y1="90" x2="268" y2="176" stroke="#c98a4b" stroke-width="8" stroke-linecap="round"/>
      <line x1="232" y1="90" x2="300" y2="150" stroke="#c98a4b" stroke-width="3" stroke-dasharray="5 5" stroke-opacity=".6"/>
      ${T(320, 160, 'posição real (tracejado)', 'font-size="11"')}${T(320, 186, 'imagem vista', 'font-size="11"')}`,
    'Canudo dentro de um copo de água parecendo quebrado');

  F.prisma = () => svg(480, 200, `
      <polygon points="220,30 140,180 300,180" fill="#d4ecf7" fill-opacity=".6" stroke="#4f88a8" stroke-width="2"/>
      ${arrowL(20, 120, 175, 112)}${T(30, 110, 'luz branca', 'font-size="12" font-weight="700"')}
      ${['#d62728', '#ff7f0e', '#e6c200', '#2ca02c', '#1f77b4', '#6a3d9a'].map((c, k) => `<line x1="175" y1="112" x2="262" y2="${126 + k * 4}" stroke="${c}" stroke-width="2"/><line x1="262" y1="${126 + k * 4}" x2="450" y2="${120 + k * 16}" stroke="${c}" stroke-width="3"/>`).join('')}
      ${T(456, 124, 'vermelho', 'font-size="11"')}${T(456, 204, '', '')}${T(410, 196, 'violeta', 'font-size="11"')}`,
    'Luz branca se separando em cores ao atravessar um prisma');

  F.fibra = () => svg(480, 150, `
      <rect x="20" y="40" width="440" height="70" rx="30" fill="#d4ecf7" fill-opacity=".7" stroke="#4f88a8" stroke-width="2"/>
      <polyline points="20,70 80,44 160,106 240,44 320,106 400,44 460,80" fill="none" class="s-hot" stroke-width="3"/>
      ${T(240, 136, 'a luz “quica” nas paredes: reflexão total', 'text-anchor="middle" font-size="12" font-weight="700"')}`,
    'Fibra óptica com a luz refletindo totalmente nas paredes');

  /* ---------- interferência ---------- */
  F.pulsos = () => svg(480, 230, `
      ${T(10, 18, 'Construtiva', 'font-weight="700"')}
      ${line(20, 80, 460, 80, 'stroke-opacity=".4"')}
      <path d="M40,80 L80,80 Q100,40 120,80 L140,80" fill="none" class="s-cold" stroke-width="3"/>
      <path d="M340,80 L360,80 Q380,40 400,80 L440,80" fill="none" class="s-hot" stroke-width="3"/>
      ${arrowL(150, 60, 190, 60)}${arrowL(330, 60, 290, 60)}
      <path d="M210,80 Q240,0 270,80" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/>${T(240, 14, 'soma', 'text-anchor="middle" font-size="11"')}
      ${T(10, 128, 'Destrutiva', 'font-weight="700"')}
      ${line(20, 180, 460, 180, 'stroke-opacity=".4"')}
      <path d="M40,180 L80,180 Q100,140 120,180 L140,180" fill="none" class="s-cold" stroke-width="3"/>
      <path d="M340,180 L360,180 Q380,220 400,180 L440,180" fill="none" class="s-hot" stroke-width="3"/>
      ${arrowL(150, 160, 190, 160)}${arrowL(330, 160, 290, 160)}
      ${T(240, 172, 'soma = 0', 'text-anchor="middle" font-size="11"')}`, 'Pulsos se encontrando: interferência construtiva e destrutiva');

  F.duasFontes = () => svg(480, 220, `
      ${[1, 2, 3, 4, 5, 6].map(k => `<circle cx="70" cy="80" r="${k * 30}" fill="none" class="s-cold" stroke-opacity="${1 - k * .12}" stroke-width="2"/><circle cx="70" cy="140" r="${k * 30}" fill="none" class="s-hot" stroke-opacity="${1 - k * .12}" stroke-width="2"/>`).join('')}
      <circle cx="70" cy="80" r="5" fill="#000"/><circle cx="70" cy="140" r="5" fill="#000"/>
      ${T(40, 84, 'F₁', 'font-weight="700"')}${T(40, 144, 'F₂', 'font-weight="700"')}
      <circle cx="250" cy="110" r="6" fill="none" stroke="currentColor" stroke-width="2"/>${T(260, 106, 'P', 'font-weight="700"')}
      ${T(300, 40, 'círculos = cristas', 'font-size="12"')}`, 'Duas fontes emitindo ondas circulares que se cruzam');

  F.bolha = () => svg(480, 180, `
      <defs><linearGradient id="gB" x1="0" x2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".25" stop-color="#ffd166"/><stop offset=".5" stop-color="#6bd36b"/><stop offset=".75" stop-color="#4f8ff0"/><stop offset="1" stop-color="#b36bff"/></linearGradient></defs>
      <circle cx="140" cy="90" r="70" fill="url(#gB)" fill-opacity=".35" stroke="#888"/>
      <rect x="290" y="70" width="160" height="14" fill="#d4ecf7" stroke="#4f88a8"/>
      ${arrowL(300, 20, 330, 68, 's-hot', 'AH', 2)}${arrowL(330, 70, 360, 22, 's-cold', 'AC', 2)}${arrowL(345, 84, 372, 22, 's-cold', 'AC', 2)}
      ${T(370, 110, 'película fina', 'text-anchor="middle" font-size="12"')}${T(370, 130, 'duas reflexões interferem', 'text-anchor="middle" font-size="12"')}`,
    'Bolha de sabão colorida por interferência em película fina');

  /* ---------- difração ---------- */
  F.fenda = (o = {}) => {
    const big = o.grande;
    const gap = big ? 120 : 24;
    const yA = 110 - gap / 2, yB = 110 + gap / 2;
    return svg(480, 220, `
      ${[0, 1, 2, 3, 4].map(k => line(40 + k * 30, 20, 40 + k * 30, 200, 'class="s-cold" stroke-width="3"')).join('')}
      <rect x="196" y="0" width="10" height="${yA}" fill="#333"/><rect x="196" y="${yB}" width="10" height="${220 - yB}" fill="#333"/>
      ${big ? [0, 1, 2, 3, 4].map(k => `<path d="M${230 + k * 30},${yA + 4} L${230 + k * 30},${yB - 4}" class="s-cold" stroke-width="3" fill="none"/><path d="M${230 + k * 30},${yA + 4} q-8,-8 -14,-16 M${230 + k * 30},${yB - 4} q-8,8 -14,16" class="s-cold" stroke-width="2" fill="none"/>`).join('')
              : [1, 2, 3, 4, 5].map(k => `<path d="M206,${110 - k * 30} A${k * 30},${k * 30} 0 0 1 206,${110 + k * 30}" class="s-cold" stroke-width="3" fill="none"/>`).join('')}
      ${T(30, 214, 'ondas planas', 'font-size="12"')}${T(330, 214, big ? 'fenda larga: pouca difração' : 'fenda ≈ λ: muita difração', 'font-size="12" font-weight="700" text-anchor="middle"')}`,
      big ? 'Fenda larga: a onda passa quase reta' : 'Fenda estreita: a onda se espalha');
  };

  F.muro = () => svg(480, 200, `
      <rect x="220" y="40" width="20" height="150" fill="url(#HT)" stroke="currentColor"/>
      <circle cx="120" cy="110" r="12" fill="none" stroke="currentColor" stroke-width="2"/><line x1="120" y1="122" x2="120" y2="175" stroke="currentColor" stroke-width="2"/>
      <circle cx="360" cy="110" r="12" fill="none" stroke="currentColor" stroke-width="2"/><line x1="360" y1="122" x2="360" y2="175" stroke="currentColor" stroke-width="2"/>
      ${[1, 2, 3].map(k => `<path d="M${140 + k * 20},${100 - k * 14} q20,-30 ${60 + k * 10},${-10 + k * 4} q${40 - k * 6},10 ${70 - k * 10},${60 + k * 12}" fill="none" class="s-hot" stroke-width="2"/>`).join('')}
      ${T(120, 196, 'fala', 'text-anchor="middle" font-size="12"')}${T(360, 196, 'ouve sem ver', 'text-anchor="middle" font-size="12"')}`,
    'Som contornando um muro até a pessoa do outro lado');

  F.cd = () => svg(480, 170, `
      <circle cx="120" cy="85" r="70" fill="#e8e8e8" stroke="#888"/><circle cx="120" cy="85" r="14" fill="#fff" stroke="#888"/>
      ${['#d62728', '#e6c200', '#2ca02c', '#1f77b4', '#6a3d9a'].map((c, k) => `<path d="M${70 + k * 6},${40 + k * 3} A60,60 0 0 1 ${170 - k * 4},${50 + k * 5}" fill="none" stroke="${c}" stroke-width="4" stroke-opacity=".8"/>`).join('')}
      ${T(230, 70, 'trilhas muito próximas', 'font-size="12"')}${T(230, 90, '(da ordem de λ da luz)', 'font-size="12"')}${T(230, 110, '→ cores por difração', 'font-size="12" font-weight="700"')}`,
    'CD refletindo cores por difração');

  /* ---------- polarização ---------- */
  F.polarizadores = (o = {}) => {
    const cruz = o.cruzados;
    const disc = (x, ang, lb) => `<ellipse cx="${x}" cy="100" rx="22" ry="64" fill="#9aa6b8" fill-opacity=".25" stroke="currentColor" stroke-width="2"/>
      <g transform="rotate(${ang},${x},100)">${[-2, -1, 0, 1, 2].map(q => `<line x1="${x + q * 6}" y1="64" x2="${x + q * 6}" y2="136" stroke="currentColor"/>`).join('')}</g>${T(x, 186, lb, 'text-anchor="middle" font-size="12" font-weight="700"')}`;
    return svg(480, 200, `
      ${[0, 30, 60, 90, 120, 150].map(a => `<line x1="70" y1="70" x2="70" y2="130" class="s-hot" stroke-width="2" transform="rotate(${a},70,100)"/>`).join('')}
      ${T(70, 186, 'luz natural', 'text-anchor="middle" font-size="12"')}
      ${disc(170, 0, 'filtro 1')}
      <line x1="250" y1="70" x2="250" y2="130" class="s-hot" stroke-width="3" marker-start="url(#AH)" marker-end="url(#AH)"/>
      ${disc(330, cruz ? 90 : 0, cruz ? 'filtro 2 (girado 90°)' : 'filtro 2')}
      ${cruz ? T(420, 104, 'nada passa', 'font-size="12" font-weight="700" class="hot"') : `<line x1="420" y1="70" x2="420" y2="130" class="s-hot" stroke-width="3" marker-start="url(#AH)" marker-end="url(#AH)"/>`}
      ${arrowL(20, 20, 460, 20)}${T(240, 14, 'propagação', 'text-anchor="middle" font-size="11"')}`,
      cruz ? 'Dois filtros polarizadores cruzados bloqueando a luz' : 'Luz passando por dois filtros polarizadores alinhados');
  };

  F.oculos = () => svg(480, 190, `
      <circle cx="60" cy="40" r="20" fill="#ffd166" stroke="#c98a00"/>
      <rect x="20" y="140" width="250" height="40" fill="#4f8ff0" fill-opacity=".5"/>${T(30, 172, 'água', 'font-size="12"')}
      ${arrowL(75, 55, 170, 138, 's-hot', 'AH', 2)}${arrowL(172, 140, 330, 70, 's-hot', 'AH', 2)}
      <line x1="230" y1="96" x2="230" y2="122" class="s-hot" stroke-width="2"/>${T(236, 126, 'reflexo polarizado', 'font-size="11"')}
      <rect x="340" y="50" width="56" height="34" rx="10" fill="#333" fill-opacity=".8"/><rect x="404" y="50" width="56" height="34" rx="10" fill="#333" fill-opacity=".8"/><line x1="396" y1="62" x2="404" y2="62" stroke="#333" stroke-width="3"/>
      ${T(400, 110, 'óculos polarizados', 'text-anchor="middle" font-size="12" font-weight="700"')}${T(400, 128, 'cortam o reflexo', 'text-anchor="middle" font-size="12"')}`,
    'Reflexo do sol na água sendo bloqueado por óculos polarizados');

  F.fenomenos = () => svg(480, 120, `
      ${['reflexão', 'refração', 'interferência', 'difração', 'polarização'].map((t, k) => `<rect x="${8 + k * 94}" y="40" width="86" height="40" rx="4" fill="#fff" stroke="currentColor"/>${T(51 + k * 94, 65, t, 'text-anchor="middle" font-size="12" font-weight="700"')}`).join('')}`,
    'Os cinco fenômenos ondulatórios');
})();
