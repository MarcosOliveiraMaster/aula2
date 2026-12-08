FÍSICA — DILATAÇÃO TÉRMICA
Teoria, simuladores interativos (estilo PhET) e exercícios resolvidos passo a passo.

Como usar: abra index.html em qualquer navegador moderno (funciona offline;
o KaTeX, usado para as fórmulas, está incluído em assets/vendor/katex).

Áreas de estudo (cada uma começa com um simulador):
  0. Conceitos iniciais ......... simulador de partículas (agitação térmica)
  1. Dilatação linear ........... barra + régua + lente de zoom (L0, ΔT, material)
  2. Dilatação superficial ...... chapa com furo (o furo também aumenta)
  3. Dilatação volumétrica ...... cubo + densidade
  4. Dilatação dos líquidos ..... frasco que transborda (real = recipiente + aparente)
  5. Lâmina bimetálica .......... chave elétrica / disjuntor térmico com chama

Em cada área: simulador → teoria → pegadinhas → exercícios em 4 níveis
(Simplificada, Fácil, Média e Difícil/vestibular), com esquemas, correção
imediata e botão "Ver resolução passo a passo".

Estrutura:
  index.html                 conteúdo teórico e esqueleto das áreas
  assets/css/style.css       layout responsivo, tema claro/escuro (variáveis CSS)
  assets/js/figuras.js       esquemas em SVG usados na teoria e nas questões
  assets/js/simuladores.js   simuladores em Canvas
  assets/js/exercicios.js    banco de questões e resoluções (fácil de ampliar)
  assets/js/app.js           navegação, tema e inicialização

Para adicionar uma questão, inclua um objeto na lista da área em
assets/js/exercicios.js (level 1–4, stmt, fig opcional, opts, ans, sol).
