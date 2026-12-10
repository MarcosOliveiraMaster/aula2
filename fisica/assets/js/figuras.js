/* =========================================================
   Esquemas em SVG usados na teoria e nas questões.
   Cada função devolve uma string <svg>. As cores seguem o
   tema (classes definidas em style.css).
   ========================================================= */
(function(){
  'use strict';

  let figN = 0;
  // ids únicos por figura (marcadores de seta não aparecem se apontarem para uma figura oculta)
  const svg = (w, h, body, label) => uniq(
    `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label || 'Esquema'}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker>
        <marker id="arrH" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="hot"/></marker>
        <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/></pattern>
      </defs>${body}</svg>`);
  const uniq = str => { const n = ++figN; return str.replace(/id="(arr|arrH|hatch|gEsf)"/g, `id="$1-${n}"`).replace(/url\(#(arr|arrH|hatch|gEsf)\)/g, `url(#$1-${n})`); };

  // cota com setas nas duas pontas
  const dim = (x1, y1, x2, y2, text, cls = '', dy = -6) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="1.4" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <text x="${mx}" y="${my + dy}" text-anchor="middle" font-size="13" font-weight="700" class="${cls}">${text}</text>`;
  };

  // termômetro simples
  const thermo = (x, y, level, text, hot) => {
    const h = 56, fill = Math.max(6, Math.min(h - 8, level * (h - 8)));
    return `<g>
      <rect x="${x - 5}" y="${y}" width="10" height="${h}" rx="5" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <circle cx="${x}" cy="${y + h + 6}" r="9" class="${hot ? 'hot' : 'cold'}"/>
      <rect x="${x - 2.5}" y="${y + h - fill}" width="5" height="${fill + 2}" class="${hot ? 'hot' : 'cold'}"/>
      <text x="${x + 14}" y="${y + 18}" font-size="13" font-weight="700">${text}</text></g>`;
  };

  const flame = (x, y, s = 1) =>
    `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 C-12,-10 -6,-22 0,-34 C4,-24 14,-16 8,-4 C14,-10 12,-18 10,-22 C20,-12 16,2 0,0 z" class="hot"/><path d="M2,-2 C-4,-8 0,-16 2,-20 C6,-12 8,-6 2,-2z" fill="#ffd166"/></g>`;

  const F = {};

  /* ---------- Conceitos ---------- */
  F.particulas = () => {
    let a = '', b = '';
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      a += `<circle cx="${40 + i * 26}" cy="${50 + j * 26}" r="8" class="cold"/>`;
      const jx = (Math.sin(i * 7 + j * 3) * 5).toFixed(1), jy = (Math.cos(i * 5 + j * 11) * 5).toFixed(1);
      b += `<circle cx="${300 + i * 34 + +jx}" cy="${38 + j * 34 + +jy}" r="8" class="hot"/>
            <circle cx="${300 + i * 34}" cy="${38 + j * 34}" r="13" fill="none" class="s-hot" stroke-dasharray="2 3" stroke-width="1"/>`;
    }
    return svg(480, 200, `
      <rect x="22" y="32" width="114" height="114" rx="8" fill="none" stroke="currentColor" stroke-opacity=".4"/>
      ${a}<text x="79" y="176" text-anchor="middle" font-size="13" font-weight="700">frio: pouca agitação</text>
      <line x1="170" y1="90" x2="250" y2="90" stroke="currentColor" stroke-width="2" marker-end="url(#arr)"/>
      <text x="210" y="80" text-anchor="middle" font-size="12">aquecimento</text>
      <rect x="282" y="20" width="138" height="138" rx="8" fill="none" stroke="currentColor" stroke-opacity=".4"/>
      ${b}<text x="351" y="186" text-anchor="middle" font-size="13" font-weight="700">quente: mais agitação e mais espaço</text>`,
      'Partículas no frio próximas e no quente mais afastadas');
  };

  /* ---------- Linear ---------- */
  F.barra = (o = {}) => {
    const L0 = o.L0 || 'L₀', t0 = o.t0 || 'T₀', t1 = o.t1 || 'T', mat = o.mat || 'barra metálica';
    return svg(480, 190, `
      ${thermo(30, 30, .25, t0, false)}
      <rect x="70" y="50" width="300" height="22" rx="4" class="metal"/>
      <text x="220" y="66" text-anchor="middle" font-size="12" fill="#1d2433">${mat}</text>
      ${dim(70, 34, 370, 34, L0)}
      ${thermo(30, 110, .8, t1, true)}
      <rect x="70" y="130" width="330" height="22" rx="4" class="metal s-hot" stroke-width="2"/>
      <rect x="370" y="130" width="30" height="22" class="hot" opacity=".55"/>
      <line x1="370" y1="40" x2="370" y2="176" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity=".6"/>
      ${dim(370, 168, 400, 168, 'ΔL', 'hot', 16)}
      <text x="410" y="146" font-size="12" class="muted">(exagerado)</text>`,
      'Barra antes e depois do aquecimento, com a variação de comprimento');
  };

  F.fio = (o = {}) => svg(480, 150, `
      <rect x="20" y="40" width="14" height="90" class="metal"/><rect x="446" y="40" width="14" height="90" class="metal"/>
      <path d="M34,50 Q240,${o.sag || 80} 446,50" fill="none" stroke="#c98a4b" stroke-width="3"/>
      ${dim(34, 24, 446, 24, o.L0 || 'L₀')}
      <text x="240" y="140" text-anchor="middle" font-size="13">${o.txt || 'fio de cobre entre dois postes'}</text>`, 'Fio entre dois postes');

  F.grafico = (o = {}) => {
    // gráfico L x T genérico
    const x0 = 70, y0 = 160, w = 340, h = 120;
    const pts = o.pts || [[0, 100.00], [50, 100.12]];
    const [tA, lA] = pts[0], [tB, lB] = pts[1];
    const px = t => x0 + (t - tA) / (tB - tA) * (w - 40);
    const py = l => y0 - 20 - (l - lA) / (lB - lA) * (h - 30);
    return svg(480, 200, `
      <line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="currentColor" marker-end="url(#arr)"/>
      <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - h - 20}" stroke="currentColor" marker-end="url(#arr)"/>
      <text x="${x0 + w}" y="${y0 + 32}" font-size="13" text-anchor="end">${o.xl || 'T (°C)'}</text>
      <text x="${x0 - 8}" y="${y0 - h - 22}" font-size="13" text-anchor="end">${o.yl || 'L (cm)'}</text>
      <line x1="${px(tA)}" y1="${py(lA)}" x2="${px(tB)}" y2="${py(lB)}" class="s-hot" stroke-width="3"/>
      <line x1="${px(tB)}" y1="${y0}" x2="${px(tB)}" y2="${py(lB)}" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity=".6"/>
      <line x1="${x0}" y1="${py(lB)}" x2="${px(tB)}" y2="${py(lB)}" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity=".6"/>
      <circle cx="${px(tA)}" cy="${py(lA)}" r="4" class="hot"/><circle cx="${px(tB)}" cy="${py(lB)}" r="4" class="hot"/>
      <text x="${x0 - 6}" y="${py(lA) + 4}" font-size="12" text-anchor="end">${lA.toFixed(2).replace('.', ',')}</text>
      <text x="${x0 - 6}" y="${py(lB) + 4}" font-size="12" text-anchor="end">${lB.toFixed(2).replace('.', ',')}</text>
      <text x="${px(tA)}" y="${y0 + 16}" font-size="12" text-anchor="middle">${tA}</text>
      <text x="${px(tB)}" y="${y0 + 16}" font-size="12" text-anchor="middle">${tB}</text>`, 'Gráfico do comprimento em função da temperatura');
  };

  F.duasBarras = () => svg(480, 170, `
      <rect x="40" y="40" width="200" height="20" rx="3" class="metal"/><text x="140" y="55" text-anchor="middle" font-size="12" fill="#1d2433">alumínio (α = 24×10⁻⁶ °C⁻¹)</text>
      <rect x="40" y="100" width="400" height="20" rx="3" class="metal2"/><text x="240" y="115" text-anchor="middle" font-size="12" fill="#1d2433">ferro (α = 12×10⁻⁶ °C⁻¹)</text>
      <line x1="40" y1="30" x2="40" y2="130" stroke="currentColor" stroke-width="2"/>
      <line x1="240" y1="66" x2="240" y2="130" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity=".6"/>
      ${dim(240, 145, 440, 145, 'diferença = 30 cm (sempre!)', 'hot', 18)}`, 'Duas barras de materiais diferentes alinhadas por uma extremidade');

  F.trilhos = (o = {}) => svg(480, 140, `
      <rect x="10" y="50" width="210" height="20" rx="2" class="metal"/>
      <rect x="${252}" y="50" width="210" height="20" rx="2" class="metal"/>
      <rect x="10" y="74" width="460" height="10" fill="url(#hatch)"/>
      ${dim(220, 36, 252, 36, o.d || 'd', 'hot')}
      ${dim(10, 104, 220, 104, o.L0 || 'L₀ = 20 m', '', 18)}
      ${dim(252, 104, 462, 104, o.L0 || 'L₀ = 20 m', '', 18)}`, 'Dois trilhos consecutivos separados por uma junta de dilatação');

  /* ---------- Superficial ---------- */
  F.furo = () => svg(480, 200, `
      <rect x="30" y="40" width="150" height="110" rx="4" class="metal"/>
      <circle cx="105" cy="95" r="26" class="bg" stroke="currentColor" stroke-dasharray="3 3"/>
      <text x="105" y="176" text-anchor="middle" font-size="13" font-weight="700" class="cold">antes (frio)</text>
      <line x1="200" y1="95" x2="260" y2="95" stroke="currentColor" stroke-width="2" marker-end="url(#arr)"/>
      ${flame(230, 140, .8)}
      <rect x="280" y="26" width="180" height="138" rx="4" class="metal"/>
      <rect x="295" y="40" width="150" height="110" rx="4" fill="none" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity=".6"/>
      <circle cx="370" cy="95" r="33" class="bg s-hot" stroke-width="2"/>
      <circle cx="370" cy="95" r="26" fill="none" stroke="currentColor" stroke-dasharray="3 3" stroke-opacity=".6"/>
      <text x="370" y="186" text-anchor="middle" font-size="13" font-weight="700" class="hot">depois (quente): furo MAIOR</text>`, 'Chapa com furo antes e depois do aquecimento: o furo aumenta');

  F.chapa = (o = {}) => svg(480, 190, `
      <rect x="140" y="30" width="${o.sq ? 130 : 200}" height="130" rx="3" class="metal"/>
      ${o.hole ? `<rect x="${o.sq ? 185 : 215}" y="75" width="50" height="40" class="bg" stroke="currentColor"/><text x="${o.sq ? 210 : 240}" y="100" font-size="12" text-anchor="middle" font-weight="700">${o.hole}</text>` : ''}
      ${o.label ? `<text x="${o.sq ? 205 : 240}" y="${o.hole ? 60 : 100}" text-anchor="middle" font-size="14" font-weight="700" fill="#1d2433">${o.label}</text>` : ''}
      ${o.side ? dim(140, 176, o.sq ? 270 : 340, 176, o.side, '', -4) : ''}
      ${o.side2 ? dim(o.sq ? 286 : 356, 30, o.sq ? 286 : 356, 160, '', '') + `<text x="${o.sq ? 294 : 364}" y="100" font-size="13" font-weight="700">${o.side2}</text>` : ''}
      ${thermo(60, 50, o.hot ? .8 : .3, o.temp || '', !!o.hot)}`, o.aria || 'Chapa metálica');

  F.anel = () => svg(480, 200, `
      <circle cx="130" cy="100" r="62" class="metal2"/><circle cx="130" cy="100" r="38" class="bg" stroke="currentColor"/>
      ${dim(92, 100, 168, 100, '4,99 cm', '', -8)}
      <text x="130" y="186" text-anchor="middle" font-size="13" font-weight="700">anel de aço (20 °C)</text>
      <rect x="300" y="38" width="80" height="124" rx="6" class="metal"/>
      ${dim(300, 100, 380, 100, '5,00 cm', '', -8)}
      <text x="340" y="186" text-anchor="middle" font-size="13" font-weight="700">eixo</text>`, 'Anel de aço com diâmetro interno menor que o eixo');

  /* ---------- Volumétrica ---------- */
  F.cubo = (o = {}) => {
    const s = 100, d = 40, x = 150, y = 60;
    return svg(480, 200, `
      <polygon points="${x},${y} ${x + s},${y} ${x + s + d},${y - d * .6} ${x + d},${y - d * .6}" class="metal3" stroke="currentColor"/>
      <polygon points="${x + s},${y} ${x + s + d},${y - d * .6} ${x + s + d},${y + s - d * .6} ${x + s},${y + s}" class="metal2" stroke="currentColor" opacity=".9"/>
      <rect x="${x}" y="${y}" width="${s}" height="${s}" class="metal" stroke="currentColor"/>
      ${dim(x, y + s + 16, x + s, y + s + 16, o.a || 'a₀', '', 16)}
      ${o.label ? `<text x="${x + s / 2}" y="${y + s / 2 + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#1d2433">${o.label}</text>` : ''}
      ${thermo(60, 60, o.hot ? .8 : .3, o.temp || '', !!o.hot)}
      ${o.right ? `<text x="320" y="110" font-size="13">${o.right}</text>` : ''}`, 'Bloco cúbico');
  };

  F.esfera = (o = {}) => svg(480, 190, `
      <defs><radialGradient id="gEsf" cx=".35" cy=".35"><stop offset="0" stop-color="#f0c39a"/><stop offset="1" stop-color="#b06a30"/></radialGradient></defs>
      <circle cx="240" cy="92" r="70" fill="url(#gEsf)"/>
      <text x="240" y="98" text-anchor="middle" font-size="14" font-weight="700" fill="#2a1505">${o.label || ''}</text>
      ${thermo(80, 50, .3, o.t0 || '', false)}${thermo(390, 50, .85, o.t1 || '', true)}`, 'Esfera metálica');

  /* ---------- Líquidos ---------- */
  F.frasco = (o = {}) => {
    const over = o.over;
    return svg(480, 210, `
      <path d="M150,30 L150,60 Q110,80 110,130 L110,180 Q110,190 120,190 L240,190 Q250,190 250,180 L250,130 Q250,80 210,60 L210,30 z" class="glass" stroke-width="2"/>
      <path d="M152,32 L152,61 Q112,81 112,130 L112,180 Q112,188 120,188 L240,188 Q248,188 248,180 L248,130 Q248,81 208,61 L208,32 z" class="liquid"/>
      ${over ? `<path d="M208,32 Q300,8 334,150" fill="none" stroke="#4f8ff0" stroke-width="5" stroke-linecap="round"/>
      <rect x="300" y="110" width="80" height="80" rx="3" class="glass" stroke-width="2"/><rect x="302" y="160" width="76" height="28" class="liquid"/>
      <text x="340" y="104" text-anchor="middle" font-size="12">${o.overTxt || 'transbordou'}</text>` : ''}
      <text x="180" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${o.label || ''}</text>
      ${o.heat ? flame(180, 206, .7) : ''}
      ${thermo(40, 60, o.heat ? .8 : .3, o.temp || '', !!o.heat)}`, 'Frasco de vidro cheio de líquido');
  };

  F.realAparente = () => svg(480, 210, `<g transform="translate(0,6)">
      <rect x="40" y="50" width="90" height="130" class="glass" stroke-width="2"/><rect x="42" y="52" width="86" height="126" class="liquid"/>
      <text x="85" y="200" text-anchor="middle" font-size="12" font-weight="700">frio: cheio até a boca</text>
      <line x1="150" y1="115" x2="190" y2="115" stroke="currentColor" stroke-width="2" marker-end="url(#arr)"/>
      <rect x="210" y="44" width="102" height="136" class="glass" stroke-width="2"/>
      <rect x="216" y="50" width="90" height="130" fill="none" stroke="currentColor" stroke-dasharray="3 3" stroke-opacity=".6"/>
      <rect x="212" y="46" width="98" height="132" class="liquid"/>
      <path d="M310,46 Q330,40 334,80 L336,130" fill="none" stroke="#4f8ff0" stroke-width="5" stroke-linecap="round"/>
      <rect x="350" y="120" width="70" height="60" class="glass" stroke-width="2"/><rect x="352" y="150" width="66" height="28" class="liquid"/>
      <text x="385" y="200" text-anchor="middle" font-size="12" font-weight="700">ΔV aparente</text>
      <text x="261" y="34" text-anchor="middle" font-size="12" font-weight="700">ΔV recipiente</text>
      <text x="300" y="14" text-anchor="middle" font-size="12" font-weight="700" class="hot">ΔV real = ΔV rec + ΔV ap</text></g>`,
      'Dilatação real é a soma da dilatação do recipiente com a aparente');

  F.tanque = () => svg(480, 170, `
      <rect x="60" y="40" width="300" height="80" rx="40" class="metal"/>
      <rect x="360" y="60" width="70" height="60" rx="6" class="metal2"/>
      <circle cx="120" cy="130" r="16" fill="#333"/><circle cx="300" cy="130" r="16" fill="#333"/><circle cx="400" cy="130" r="16" fill="#333"/>
      <text x="210" y="86" text-anchor="middle" font-size="14" font-weight="700" fill="#1d2433">30 000 L de gasolina</text>
      ${thermo(18, 30, .25, '10 °C', false)}
      <text x="240" y="166" text-anchor="middle" font-size="12">carregado na refinaria a 10 °C · descarregado a 30 °C</text>`, 'Caminhão-tanque de combustível');

  F.lago = () => svg(480, 190, `
      <rect x="40" y="30" width="400" height="20" fill="#dff3ff" stroke="#9cc7e0"/>
      <text x="240" y="45" text-anchor="middle" font-size="12" fill="#1d2433">gelo (0 °C)</text>
      <rect x="40" y="50" width="400" height="40" fill="#8ec5f5"/><text x="240" y="75" text-anchor="middle" font-size="12" fill="#1d2433">água a ≈ 1–3 °C</text>
      <rect x="40" y="90" width="400" height="70" fill="#3d7fd8"/><text x="240" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">água a 4 °C (mais densa) — fundo</text>
      <path d="M190,140 q10,-8 20,0 q-10,8 -20,0 z M210,140 l8,-6 v12 z" fill="#ffd166"/>
      <text x="240" y="182" text-anchor="middle" font-size="12">lago no inverno rigoroso</text>`, 'Lago congelado na superfície com água a 4 °C no fundo');

  /* ---------- Bimetal / aplicações ---------- */
  F.bimetal = () => {
    const strip = (y, bend, a, b) => {
      // bend > 0 curva para baixo
      const p = (o) => `M40,${y + o} Q160,${y + o} 260,${y + o + bend}`;
      return `<path d="${p(0)}" fill="none" stroke="${a}" stroke-width="8"/>
              <path d="${p(8)}" fill="none" stroke="${b}" stroke-width="8"/>
              <rect x="22" y="${y - 10}" width="18" height="28" fill="url(#hatch)" stroke="currentColor"/>`;
    };
    return svg(480, 260, `
      ${strip(30, 0, '#9aa6b8', '#c98a4b')}<text x="300" y="44" font-size="12" font-weight="700">20 °C: reta</text>
      ${strip(105, 38, '#9aa6b8', '#c98a4b')}<text x="300" y="130" font-size="12" font-weight="700" class="hot">aquecida: curva p/ o cobre</text>
      ${strip(210, -38, '#9aa6b8', '#c98a4b')}<text x="300" y="196" font-size="12" font-weight="700" class="cold">resfriada: curva p/ o alumínio</text>
      <rect x="40" y="244" width="12" height="10" fill="#9aa6b8"/><text x="56" y="253" font-size="11">alumínio (α maior)</text>
      <rect x="180" y="244" width="12" height="10" fill="#c98a4b"/><text x="196" y="253" font-size="11">cobre (α menor)</text>`,
      'Lâmina bimetálica de alumínio em cima e cobre embaixo: reta, aquecida e resfriada');
  };

  F.bimetalAB = () => svg(480, 120, `
      <rect x="40" y="40" width="360" height="14" fill="#9aa6b8"/><text x="220" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#1d2433">metal A (α maior)</text>
      <rect x="40" y="54" width="360" height="14" fill="#c98a4b"/><text x="220" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#1d2433">metal B (α menor)</text>
      <rect x="22" y="30" width="18" height="48" fill="url(#hatch)" stroke="currentColor"/>
      <text x="220" y="100" text-anchor="middle" font-size="13">lâmina soldada a 20 °C</text>`, 'Lâmina bimetálica com metal A em cima e B embaixo');

  F.disjuntor = () => svg(480, 210, `
      <rect x="30" y="40" width="20" height="40" fill="url(#hatch)" stroke="currentColor"/>
      <path d="M50,56 L250,56" stroke="#9aa6b8" stroke-width="7"/><path d="M50,63 L250,63" stroke="#c98a4b" stroke-width="7"/>
      <rect x="250" y="66" width="22" height="10" fill="#e0b84b" stroke="currentColor"/>
      <text x="282" y="80" font-size="11">contato</text>
      <path d="M40,80 L40,170 L150,170" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M261,76 L261,170 L230,170" fill="none" stroke="currentColor" stroke-width="2"/>
      <circle cx="190" cy="170" r="16" fill="#ffd166" stroke="currentColor"/><path d="M182,170 q8,-10 16,0" fill="none" stroke="currentColor"/>
      <line x1="150" y1="170" x2="174" y2="170" stroke="currentColor" stroke-width="2"/><line x1="206" y1="170" x2="230" y2="170" stroke="currentColor" stroke-width="2"/>
      <text x="190" y="200" text-anchor="middle" font-size="12">carga (circuito fechado)</text>
      <text x="340" y="50" font-size="12" font-weight="700">corrente alta</text><text x="340" y="66" font-size="12">→ efeito Joule</text><text x="340" y="82" font-size="12">→ lâmina aquece</text><text x="340" y="98" font-size="12">→ curva e…?</text>`,
      'Disjuntor térmico com lâmina bimetálica tocando um contato');

  F.fios = () => svg(480, 150, `
      <rect x="20" y="20" width="10" height="120" class="metal"/><rect x="450" y="20" width="10" height="120" class="metal"/>
      <path d="M30,30 Q240,110 450,30" fill="none" class="s-hot" stroke-width="3"/>
      <path d="M30,30 Q240,60 450,30" fill="none" class="s-cold" stroke-width="3"/>
      <text x="240" y="126" text-anchor="middle" font-size="12" class="hot" font-weight="700">verão: fio dilatado, mais “barriga”</text>
      <text x="240" y="16" text-anchor="middle" font-size="12" class="cold" font-weight="700">inverno: fio contraído, mais esticado</text>`, 'Fios elétricos mais curvados no verão e mais esticados no inverno');

  F.pote = () => svg(480, 180, `
      <rect x="170" y="40" width="140" height="22" rx="4" class="metal"/><text x="240" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#1d2433">tampa de metal</text>
      <path d="M180,62 L180,160 Q180,170 190,170 L290,170 Q300,170 300,160 L300,62" class="glass" stroke-width="2"/>
      <text x="240" y="120" text-anchor="middle" font-size="13" font-weight="700">pote de vidro</text>
      <path d="M340,20 q10,10 0,20 q-10,10 0,20" fill="none" class="s-hot" stroke-width="2"/><path d="M360,20 q10,10 0,20 q-10,10 0,20" fill="none" class="s-hot" stroke-width="2"/>
      <text x="350" y="80" font-size="12" class="hot" font-weight="700">água quente</text>`, 'Pote de vidro com tampa metálica');

  F.ponte = () => svg(480, 160, `
      <rect x="20" y="60" width="210" height="16" class="metal3" stroke="currentColor"/><rect x="250" y="60" width="210" height="16" class="metal3" stroke="currentColor"/>
      <rect x="230" y="62" width="20" height="12" fill="url(#hatch)"/>
      <rect x="40" y="76" width="20" height="70" class="metal"/><rect x="230" y="76" width="20" height="70" class="metal"/><rect x="420" y="76" width="20" height="70" class="metal"/>
      ${dim(230, 46, 250, 46, 'junta', 'hot')}
      ${dim(20, 100, 230, 100, 'placa de concreto: 30 m', '', 18)}`, 'Ponte com placas de concreto separadas por juntas');

  window.FIG = F;

  // preenche <figure data-fig="..."> estáticos da teoria
  window.renderStaticFigs = function(root){
    (root || document).querySelectorAll('figure[data-fig]').forEach(fig => {
      if (fig.dataset.done) return;
      const fn = F[fig.dataset.fig];
      if (fn) fig.insertAdjacentHTML('afterbegin', fn(fig.dataset.opt ? JSON.parse(fig.dataset.opt) : undefined));
      fig.dataset.done = '1';
    });
  };
})();
