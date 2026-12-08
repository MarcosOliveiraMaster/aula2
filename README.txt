FÍSICA — DILATAÇÃO TÉRMICA e ONDULATÓRIA
Teoria, simuladores interativos (estilo PhET) e exercícios resolvidos passo a passo.

Como usar: abra index.html (Dilatação) ou ondulatoria.html (Ondulatória)
— as abas no topo alternam entre as duas matérias — em qualquer navegador moderno (funciona offline;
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
  assets/css/style.css       layout responsivo, fundo claro
  assets/js/figuras.js       esquemas em SVG usados na teoria e nas questões
  assets/js/simuladores.js   simuladores em Canvas
  assets/js/exercicios.js    banco de questões e resoluções (fácil de ampliar)
  assets/js/app.js           navegação, tema e inicialização

Para adicionar uma questão, inclua um objeto na lista da área em
assets/js/exercicios.js (level 1–4, stmt, fig opcional, opts, ans, sol).

ONDULATÓRIA (ondulatoria.html) — só questões teóricas
  0. Características da onda .... animação: A, λ, f, T, transversal/longitudinal
  1. Reflexão ................... raio incidente/refletido, superfície lisa ou rugosa
  2. Refração ................... campo de ondas mudando de meio (reflexão total)
  3. Interferência .............. cuba de ondas com duas fontes
  4. Difração ................... fenda simples ou dupla (fontes de Huygens)
  5. Polarização ................ dois filtros, luz × som
  6. Atividades (todos os temas):
     - Quiz: 10 perguntas sorteadas de 30 a cada carregamento
     - Afirmativas: 10 de 30 itens; cada item sorteia de 1 a 5 afirmativas
       (I a V) e o número de verdadeiras varia
     - Situações-problema: qual fenômeno atua + característica da onda
     - Flashcards (30 cartões, virar com clique)
     - Caça-palavras gerado a cada carregamento

  assets/js/ond-figuras.js     esquemas SVG de Ondulatória
  assets/js/ond-animacoes.js   animações em Canvas
  assets/js/ond-conteudo.js    banco de questões, quiz, afirmativas, situações,
                               flashcards e palavras (fácil de ampliar)
  assets/js/ond-atividades.js  renderização e correção das atividades
