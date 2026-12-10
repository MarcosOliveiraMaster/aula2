/* =========================================================
   Banco de exercícios por área e nível
   nível 1 = Simplificada · 2 = Fácil · 3 = Média · 4 = Difícil
   ans = índice (0 a 3) da alternativa correta
   ========================================================= */
(function(){
  'use strict';
  const R = String.raw;
  const F = window.FIG;

  const Q = {};

  /* ---------------- ÁREA 0 — CONCEITOS ---------------- */
  Q.inicio = [
    { level: 1, title: 'O que a temperatura mede?',
      stmt: R`A temperatura de um corpo está relacionada a qual grandeza microscópica?`,
      fig: F.particulas(),
      opts: ['À quantidade de partículas do corpo', 'Ao tamanho de cada partícula', 'Ao grau médio de agitação das partículas', 'À massa total do corpo'], ans: 2,
      sol: [R`A temperatura mede o nível médio de agitação das partículas.`, R`Não depende da quantidade nem do tamanho das partículas.`] },
    { level: 1, title: 'Resfriamento',
      stmt: R`Uma barra de metal é colocada no congelador. O que acontece com suas dimensões?`,
      opts: ['Aumentam, pois o gelo empurra o metal', 'Diminuem: ocorre contração térmica', 'Não mudam, metais não variam de tamanho', 'Aumentam só no comprimento'], ans: 1,
      sol: [R`Ao perder energia, a agitação das partículas diminui.`, R`A distância média entre elas diminui.`, R`O corpo <b>contrai</b> em todas as dimensões.`] },
    { level: 2, title: 'Celsius e Kelvin',
      stmt: R`Um corpo sofre uma variação de temperatura de \(50\,{}^\circ\text{C}\). Essa variação, na escala Kelvin, vale:`,
      opts: [R`\(50\,\text{K}\)`, R`\(323\,\text{K}\)`, R`\(223\,\text{K}\)`, R`\(90\,\text{K}\)`], ans: 0,
      sol: [R`Relação entre as escalas: \(T_K = T_C + 273\)`, R`Numa variação, o 273 se cancela: \(\Delta T_K = (T_{C2}+273) - (T_{C1}+273) = \Delta T_C\)`, R`Logo: \(\Delta T = 50\,\text{K}\)`, R`Por isso \(\alpha\) tem o mesmo valor em \({}^\circ\text{C}^{-1}\) e em \(\text{K}^{-1}\).`] },
    { level: 2, title: 'Escolhendo o modelo',
      stmt: R`Para calcular quanto aumenta a <b>área</b> de um azulejo num dia quente, devemos usar a dilatação:`,
      opts: ['Linear, com α', 'Superficial, com β = 2α', 'Volumétrica, com γ = 3α', 'Aparente'], ans: 1,
      sol: [R`O azulejo é uma placa fina.`, R`A grandeza de interesse é a <b>área</b>: dilatação superficial.`, R`Equação: \(\Delta A = A_0\,\beta\,\Delta T\)`, R`Coeficiente: \(\beta = 2\alpha\)`] },
    { level: 3, title: 'Relação entre coeficientes',
      stmt: R`O coeficiente de dilatação volumétrica de um metal é \(\gamma = 36 \times 10^{-6}\,{}^\circ\text{C}^{-1}\). Seus coeficientes linear e superficial são, respectivamente:`,
      opts: [R`\(12\times10^{-6}\) e \(24\times10^{-6}\)`, R`\(18\times10^{-6}\) e \(12\times10^{-6}\)`, R`\(108\times10^{-6}\) e \(72\times10^{-6}\)`, R`\(12\times10^{-6}\) e \(18\times10^{-6}\)`], ans: 0,
      sol: [R`Divida \(\gamma\) por 3: \(\dfrac{\alpha}{1} = \dfrac{\beta}{2} = \dfrac{\gamma}{3} = \dfrac{36\times10^{-6}}{3} = 12\times10^{-6}\)`, R`Coeficiente linear: \(\alpha = 12\times10^{-6}\,{}^\circ\text{C}^{-1}\)`, R`Coeficiente superficial: \(\beta = 2\alpha = 24\times10^{-6}\,{}^\circ\text{C}^{-1}\)`] },
    { level: 3, title: 'Variação em Fahrenheit',
      stmt: R`Uma variação de temperatura de \(90\,{}^\circ\text{F}\) corresponde, na escala Celsius, a uma variação de:`,
      opts: [R`\(32\,{}^\circ\text{C}\)`, R`\(162\,{}^\circ\text{C}\)`, R`\(50\,{}^\circ\text{C}\)`, R`\(58\,{}^\circ\text{C}\)`], ans: 2,
      sol: [R`Entre o gelo e a água fervente:`, R`Celsius tem \(100\) divisões; Fahrenheit tem \(180\).`, R`Proporção: \(\dfrac{\Delta T_C}{100} = \dfrac{\Delta T_F}{180}\)`, R`Substituindo: \(\Delta T_C = \dfrac{100}{180}\cdot 90 = 50\,{}^\circ\text{C}\)`, R`<b>Atenção:</b> em variações não se subtrai 32.`] },
    { level: 4, src: 'Estilo ENEM', title: 'Explicação microscópica',
      stmt: R`Um estudante afirma: “o trilho dilata no verão porque seus átomos ficam maiores”. A explicação cientificamente correta é que, com o aquecimento,`,
      opts: ['os átomos se multiplicam, aumentando a quantidade de matéria.', 'a massa do trilho aumenta, por isso ele ocupa mais espaço.', 'o ar quente penetra nos espaços entre os átomos e os empurra.', 'os átomos vibram com maior amplitude e a distância média entre eles aumenta.'], ans: 3,
      sol: [R`Os átomos <b>não mudam de tamanho</b>.`, R`O número de átomos e a massa não mudam.`, R`Com o aquecimento, os átomos vibram com maior amplitude.`, R`A distância média entre vizinhos aumenta.`, R`Somado em bilhões de átomos, o trilho fica maior.`] },
    { level: 4, title: 'Dilatação é reversível?',
      stmt: R`Uma barra de aço de \(5{,}000\,\text{m}\) a \(20\,{}^\circ\text{C}\) é aquecida até \(220\,{}^\circ\text{C}\) (sem derreter nem se deformar plasticamente) e depois volta a \(20\,{}^\circ\text{C}\). Ao final, seu comprimento será:`,
      opts: [R`maior que \(5{,}000\,\text{m}\), pois a dilatação é permanente`, R`menor que \(5{,}000\,\text{m}\), pois ela contrai mais do que dilatou`, R`igual a \(5{,}000\,\text{m}\)`, R`impossível de prever sem conhecer \(\alpha\)`], ans: 2,
      sol: [R`O comprimento depende só da temperatura: \(L = L_0(1+\alpha\Delta T)\)`, R`Ao voltar a \(20\,{}^\circ\text{C}\), o \(\Delta T\) total é zero.`, R`Logo: \(L = L_0 = 5{,}000\,\text{m}\)`, R`O processo é <b>reversível</b>.`] }
  ];

  /* ---------------- ÁREA 1 — LINEAR ---------------- */
  Q.linear = [
    { level: 1, title: 'Fio aquecido',
      stmt: R`Um fio de cobre preso entre dois postes é aquecido pelo sol. O comprimento do fio:`,
      fig: F.fio({ L0: 'L₀', txt: 'fio de cobre entre dois postes' }),
      opts: ['diminui', 'aumenta', 'não se altera', 'depende apenas da massa do fio'], ans: 1,
      sol: [R`Aquecimento: \(\Delta T > 0\).`, R`Equação: \(\Delta L = L_0\,\alpha\,\Delta T\)`, R`\(L_0\), \(\alpha\) e \(\Delta T\) positivos: \(\Delta L > 0\).`, R`O fio <b>aumenta</b> (fica mais “barrigudo” no verão).`] },
    { level: 1, title: 'Unidade de α',
      stmt: R`Na equação \(\Delta L = L_0 \cdot \alpha \cdot \Delta T\), a unidade do coeficiente \(\alpha\) no SI pode ser:`,
      opts: [R`metro (m)`, R`grau Celsius (\(^\circ\text{C}\))`, R`\(^\circ\text{C}^{-1}\) (ou \(\text{K}^{-1}\))`, R`metro por grau (\(\text{m}/^\circ\text{C}\))`], ans: 2,
      sol: [R`Isolando \(\alpha\): \(\alpha = \dfrac{\Delta L}{L_0\,\Delta T}\)`, R`\(\Delta L\) e \(L_0\) têm a mesma unidade e se cancelam.`, R`Sobra: \(\dfrac{1}{{}^\circ\text{C}} = {}^\circ\text{C}^{-1}\)`] },
    { level: 2, title: 'Dilatação de um trilho',
      stmt: R`Uma barra metálica retilínea possui comprimento \(L_0 = 90{,}0\,\text{m}\) a \(10\,{}^\circ\text{C}\). O coeficiente de dilatação linear do metal vale \(\alpha = 19\times10^{-6}\,{}^\circ\text{C}^{-1}\). Quando a barra é aquecida até \(20\,{}^\circ\text{C}\), sua dilatação \(\Delta L\) é:`,
      fig: F.barra({ L0: 'L₀ = 90 m', t0: '10 °C', t1: '20 °C' }),
      opts: [R`\(0{,}171\,\text{cm}\)`, R`\(1{,}71\,\text{cm}\)`, R`\(17{,}1\,\text{cm}\)`, R`\(171\,\text{cm}\)`], ans: 1,
      sol: [R`Dados: \(L_0 = 90\,\text{m}\), \(\alpha = 19\times10^{-6}\,{}^\circ\text{C}^{-1}\), \(\Delta T = 20 - 10 = 10\,{}^\circ\text{C}\)`, R`Equação: \(\Delta L = L_0\,\alpha\,\Delta T\)`, R`Substituindo: \(\Delta L = 90 \cdot (19\times10^{-6}) \cdot 10\)`, R`Resultado: \(\Delta L = 1710\times10^{-5} = 0{,}0171\,\text{m} = 1{,}71\,\text{cm}\)`, R`Comprimento final: \(L = 90 + 0{,}0171 = 90{,}0171\,\text{m}\)`], final: R`\(\Delta L = 1{,}71\,\text{cm}\)` },
    { level: 2, title: 'Comprimento final (cuidado!)',
      stmt: R`Um fio de cobre (\(\alpha = 17\times10^{-6}\,{}^\circ\text{C}^{-1}\)) mede \(50\,\text{m}\) a \(10\,{}^\circ\text{C}\). Qual é o <b>comprimento final</b> do fio a \(50\,{}^\circ\text{C}\)?`,
      fig: F.fio({ L0: 'L₀ = 50 m', txt: 'cobre: 10 °C → 50 °C' }),
      opts: [R`\(0{,}034\,\text{m}\)`, R`\(50{,}34\,\text{m}\)`, R`\(50{,}034\,\text{m}\)`, R`\(53{,}4\,\text{m}\)`], ans: 2,
      sol: [R`Variação de temperatura: \(\Delta T = 50 - 10 = 40\,{}^\circ\text{C}\)`, R`Dilatação: \(\Delta L = 50 \cdot 17\times10^{-6} \cdot 40 = 0{,}034\,\text{m}\)`, R`A pergunta pede o comprimento <b>final</b>: \(L = L_0 + \Delta L = 50 + 0{,}034 = 50{,}034\,\text{m}\)`, R`<b>Atenção:</b> \(0{,}034\,\text{m}\) é o \(\Delta L\), não o \(L\).`] },
    { level: 3, title: 'Lendo um gráfico',
      stmt: R`O gráfico mostra o comprimento de uma barra em função da temperatura. O coeficiente de dilatação linear do material é:`,
      fig: F.grafico({ pts: [[0, 100.00], [50, 100.12]] }),
      opts: [R`\(1{,}2\times10^{-5}\,{}^\circ\text{C}^{-1}\)`, R`\(2{,}4\times10^{-5}\,{}^\circ\text{C}^{-1}\)`, R`\(2{,}4\times10^{-6}\,{}^\circ\text{C}^{-1}\)`, R`\(2{,}4\times10^{-4}\,{}^\circ\text{C}^{-1}\)`], ans: 1,
      sol: [R`Leitura do gráfico: \(L_0 = 100{,}00\,\text{cm}\), \(L = 100{,}12\,\text{cm}\), \(\Delta T = 50\,{}^\circ\text{C}\)`, R`Dilatação: \(\Delta L = 100{,}12 - 100{,}00 = 0{,}12\,\text{cm}\)`, R`Isolando \(\alpha\): \(\alpha = \dfrac{\Delta L}{L_0\,\Delta T}\)`, R`Substituindo: \(\alpha = \dfrac{0{,}12}{100 \cdot 50} = 2{,}4\times10^{-5}\,{}^\circ\text{C}^{-1}\)`, R`Valor próximo ao do alumínio.`] },
    { level: 3, title: 'Temperaturas em Fahrenheit',
      stmt: R`Uma barra de alumínio (\(\alpha = 23\times10^{-6}\,{}^\circ\text{C}^{-1}\)) mede \(10\,\text{m}\) a \(32\,{}^\circ\text{F}\) e é aquecida até \(212\,{}^\circ\text{F}\). Sua dilatação é:`,
      fig: F.barra({ L0: 'L₀ = 10 m', t0: '32 °F', t1: '212 °F', mat: 'alumínio' }),
      opts: [R`\(4{,}14\,\text{cm}\)`, R`\(0{,}23\,\text{cm}\)`, R`\(23\,\text{cm}\)`, R`\(2{,}3\,\text{cm}\)`], ans: 3,
      sol: [R`\(\alpha\) está em \({}^\circ\text{C}^{-1}\): converta as temperaturas para Celsius.`, R`Conversão: \(32\,{}^\circ\text{F} = 0\,{}^\circ\text{C}\), \(212\,{}^\circ\text{F} = 100\,{}^\circ\text{C}\)`, R`Variação: \(\Delta T = 100\,{}^\circ\text{C}\)`, R`Dilatação: \(\Delta L = 10 \cdot 23\times10^{-6} \cdot 100 = 0{,}023\,\text{m} = 2{,}3\,\text{cm}\)`, R`<b>Atenção:</b> usar \(180\) (variação em °F) dá \(4{,}14\,\text{cm}\), que está errado.`] },
    { level: 3, title: 'Descobrindo a temperatura final',
      stmt: R`Uma barra de ferro (\(\alpha = 12\times10^{-6}\,{}^\circ\text{C}^{-1}\)) de \(2\,\text{m}\), inicialmente a \(20\,{}^\circ\text{C}\), sofre um aumento de \(2{,}4\,\text{mm}\). A temperatura <b>final</b> da barra é:`,
      opts: [R`\(100\,{}^\circ\text{C}\)`, R`\(120\,{}^\circ\text{C}\)`, R`\(80\,{}^\circ\text{C}\)`, R`\(1020\,{}^\circ\text{C}\)`], ans: 1,
      sol: [R`Converter para metros: \(\Delta L = 2{,}4\,\text{mm} = 2{,}4\times10^{-3}\,\text{m}\)`, R`Isolando \(\Delta T\): \(\Delta T = \dfrac{\Delta L}{L_0\,\alpha} = \dfrac{2{,}4\times10^{-3}}{2 \cdot 12\times10^{-6}} = 100\,{}^\circ\text{C}\)`, R`Temperatura final: \(T = T_0 + \Delta T = 20 + 100 = 120\,{}^\circ\text{C}\)`] },
    { level: 4, src: 'Estilo ENEM', title: 'Juntas de dilatação em ferrovias',
      stmt: R`Em uma ferrovia, barras de aço de comprimento \(L_0 = 20\,\text{m}\) são assentadas em sequência, com pequenas juntas de dilatação (espaços livres \(d\)) entre barras consecutivas. Sendo \(\alpha_{\text{aço}} = 11\times10^{-6}\,{}^\circ\text{C}^{-1}\) e a variação máxima de temperatura prevista \(\Delta T = 50\,{}^\circ\text{C}\), o espaçamento mínimo \(d\) para que as barras não se toquem é:`,
      fig: F.trilhos({ d: 'd', L0: 'L₀ = 20 m' }),
      opts: [R`\(0{,}55\,\text{cm}\)`, R`\(2{,}2\,\text{cm}\)`, R`\(1{,}1\,\text{cm}\)`, R`\(11\,\text{cm}\)`], ans: 2,
      sol: [R`Sem paredes fixas, cada barra dilata metade para cada lado: \(\dfrac{\Delta L}{2}\)`, R`A junta recebe metade da barra da esquerda e metade da barra da direita.`, R`Logo, a folga é a dilatação de uma barra inteira: \(d = \Delta L\)`, R`Substituindo: \(d = 20 \cdot 11\times10^{-6} \cdot 50 = 11\times10^{-3}\,\text{m}\)`, R`Convertendo: \(d = 0{,}011\,\text{m} = 1{,}1\,\text{cm} = 11\,\text{mm}\)`], final: R`\(d = 1{,}1\,\text{cm}\)` },
    { level: 4, src: 'Estilo FUVEST', title: 'Diferença constante entre duas barras',
      stmt: R`Uma barra de ferro e uma de alumínio, alinhadas por uma extremidade, têm comprimentos diferentes. Observa-se que a <b>diferença</b> entre seus comprimentos é de \(30\,\text{cm}\) e permanece \(30\,\text{cm}\) em qualquer temperatura. Dados \(\alpha_{\text{Al}} = 24\times10^{-6}\,{}^\circ\text{C}^{-1}\) e \(\alpha_{\text{Fe}} = 12\times10^{-6}\,{}^\circ\text{C}^{-1}\), o comprimento da barra de ferro é:`,
      fig: F.duasBarras(),
      opts: [R`\(30\,\text{cm}\)`, R`\(45\,\text{cm}\)`, R`\(60\,\text{cm}\)`, R`\(90\,\text{cm}\)`], ans: 2,
      sol: [R`A diferença não muda: as duas barras dilatam o <b>mesmo</b>.`, R`Condição: \(\Delta L_{\text{Fe}} = \Delta L_{\text{Al}}\)`, R`Substituindo: \(L_{\text{Fe}} \cdot 12 = L_{\text{Al}} \cdot 24 \Rightarrow L_{\text{Fe}} = 2\,L_{\text{Al}}\)`, R`Diferença dada: \(L_{\text{Fe}} - L_{\text{Al}} = 30\)`, R`Resolvendo: \(2L_{\text{Al}} - L_{\text{Al}} = 30 \Rightarrow L_{\text{Al}} = 30\,\text{cm}\)`, R`Barra de ferro: \(L_{\text{Fe}} = 60\,\text{cm}\)`, R`O material de <b>menor</b> \(\alpha\) precisa ser o mais longo.`] },
    { level: 4, src: 'Estilo UFMG', title: 'Junta de uma ponte',
      stmt: R`Uma ponte é formada por placas de concreto de \(30\,\text{m}\) (\(\alpha = 12\times10^{-6}\,{}^\circ\text{C}^{-1}\)) instaladas no dia mais frio do ano, a \(-5\,{}^\circ\text{C}\). Na região, a temperatura pode chegar a \(45\,{}^\circ\text{C}\). Qual deve ser a largura mínima de cada junta entre placas?`,
      fig: F.ponte(),
      opts: [R`\(0{,}9\,\text{cm}\)`, R`\(1{,}8\,\text{cm}\)`, R`\(3{,}6\,\text{cm}\)`, R`\(18\,\text{cm}\)`], ans: 1,
      sol: [R`Variação de temperatura (cuidado com o sinal): \(\Delta T = 45 - (-5) = 50\,{}^\circ\text{C}\)`, R`Cada junta recebe metade da dilatação de cada placa vizinha.`, R`Logo, a junta é a dilatação de uma placa: \(d = \Delta L\)`, R`Substituindo: \(d = 30 \cdot 12\times10^{-6} \cdot 50 = 0{,}018\,\text{m} = 1{,}8\,\text{cm}\)`] }
  ];

  /* ---------------- ÁREA 2 — SUPERFICIAL ---------------- */
  Q.superficial = [
    { level: 1, title: 'O furo da chapa',
      stmt: R`Uma chapa metálica com um furo no centro é aquecida. O que acontece com a área do furo?`,
      fig: F.chapa({ hole: 'furo', label: 'chapa metálica', temp: '', hot: true, aria: 'Chapa metálica com furo retangular' }),
      opts: ['Diminui, porque o metal “invade” o furo', 'Aumenta, na mesma proporção que a chapa', 'Não se altera, pois furo não é matéria', 'Depende do formato do furo'], ans: 1,
      sol: [R`O furo se comporta como se fosse feito do material da chapa.`, R`A chapa inteira se amplia por igual, como uma foto ampliada.`, R`Logo, o furo <b>aumenta</b>.`] },
    { level: 1, title: 'Coeficiente superficial',
      stmt: R`Para um material isotrópico, a relação entre o coeficiente de dilatação superficial \(\beta\) e o linear \(\alpha\) é:`,
      opts: [R`\(\beta = 3\alpha\)`, R`\(\beta = \alpha/2\)`, R`\(\beta = \alpha\)`, R`\(\beta = 2\alpha\)`], ans: 3,
      sol: [R`A área tem duas dimensões; cada uma dilata com \(\alpha\).`, R`Área final: \(A = A_0(1+\alpha\Delta T)^2 \approx A_0(1+2\alpha\Delta T)\)`, R`Logo: \(\beta = 2\alpha\)`] },
    { level: 2, title: 'Aplicação direta',
      stmt: R`Uma chapa de área \(A_0 = 200\,\text{cm}^2\) e coeficiente superficial \(\beta = 40\times10^{-6}\,{}^\circ\text{C}^{-1}\) sofre \(\Delta T = 50\,{}^\circ\text{C}\). O aumento de área é:`,
      fig: F.chapa({ label: 'A₀ = 200 cm²', temp: 'ΔT = 50 °C', hot: true }),
      opts: [R`\(0{,}4\,\text{cm}^2\)`, R`\(0{,}2\,\text{cm}^2\)`, R`\(4\,\text{cm}^2\)`, R`\(0{,}8\,\text{cm}^2\)`], ans: 0,
      sol: [R`Equação: \(\Delta A = A_0\,\beta\,\Delta T\)`, R`Substituindo: \(\Delta A = 200 \cdot 40\times10^{-6} \cdot 50 = 0{,}4\,\text{cm}^2\)`] },
    { level: 2, title: 'Convertendo coeficientes',
      stmt: R`O coeficiente de dilatação linear do ferro é \(12\times10^{-6}\,{}^\circ\text{C}^{-1}\). Seu coeficiente de dilatação superficial é:`,
      opts: [R`\(6\times10^{-6}\,{}^\circ\text{C}^{-1}\)`, R`\(12\times10^{-6}\,{}^\circ\text{C}^{-1}\)`, R`\(24\times10^{-6}\,{}^\circ\text{C}^{-1}\)`, R`\(36\times10^{-6}\,{}^\circ\text{C}^{-1}\)`], ans: 2,
      sol: [R`Coeficiente superficial: \(\beta = 2\alpha = 2 \cdot 12\times10^{-6} = 24\times10^{-6}\,{}^\circ\text{C}^{-1}\)`, R`<b>Atenção:</b> \(36\times10^{-6}\) seria o coeficiente volumétrico \(\gamma\).`] },
    { level: 3, title: 'Chapa de chumbo',
      stmt: R`Uma chapa plana de chumbo tem área de \(900\,\text{cm}^2\) a \(10\,{}^\circ\text{C}\). O coeficiente de dilatação <b>linear</b> do chumbo é \(\alpha = 27\times10^{-6}\,{}^\circ\text{C}^{-1}\). A área da chapa a \(60\,{}^\circ\text{C}\) é:`,
      fig: F.chapa({ label: 'chumbo · A₀ = 900 cm²', temp: '10 → 60 °C', hot: true }),
      opts: [R`\(901{,}215\,\text{cm}^2\)`, R`\(902{,}43\,\text{cm}^2\)`, R`\(2{,}43\,\text{cm}^2\)`, R`\(904{,}86\,\text{cm}^2\)`], ans: 1,
      sol: [R`Converter o coeficiente: \(\beta = 2\alpha = 2 \cdot 27\times10^{-6} = 54\times10^{-6}\,{}^\circ\text{C}^{-1}\)`, R`Variação de temperatura: \(\Delta T = 60 - 10 = 50\,{}^\circ\text{C}\)`, R`Variação da área: \(\Delta A = 900 \cdot 54\times10^{-6} \cdot 50 = 2{,}43\,\text{cm}^2\)`, R`Área final: \(A = 900 + 2{,}43 = 902{,}43\,\text{cm}^2\)`, R`<b>Atenção:</b> \(901{,}215\) usa \(\alpha\) no lugar de \(\beta\).`, R`<b>Atenção:</b> \(2{,}43\) é só o \(\Delta A\).`], final: R`\(A = 902{,}43\,\text{cm}^2\)` },
    { level: 3, title: 'Placa quadrada',
      stmt: R`Uma placa quadrada de alumínio (\(\alpha = 23\times10^{-6}\,{}^\circ\text{C}^{-1}\)) tem lado de \(10\,\text{cm}\). Aquecida em \(100\,{}^\circ\text{C}\), sua área aumenta:`,
      fig: F.chapa({ sq: true, side: '10 cm', side2: '10 cm', label: 'alumínio' }),
      opts: [R`\(0{,}23\,\text{cm}^2\)`, R`\(4{,}6\,\text{cm}^2\)`, R`\(0{,}69\,\text{cm}^2\)`, R`\(0{,}46\,\text{cm}^2\)`], ans: 3,
      sol: [R`Área inicial: \(A_0 = 10^2 = 100\,\text{cm}^2\)`, R`Coeficiente superficial: \(\beta = 2 \cdot 23\times10^{-6} = 46\times10^{-6}\,{}^\circ\text{C}^{-1}\)`, R`Variação da área: \(\Delta A = 100 \cdot 46\times10^{-6} \cdot 100 = 0{,}46\,\text{cm}^2\)`, R`Conferindo pelo lado: \(10\,(1 + 23\times10^{-4}) = 10{,}023\,\text{cm}\)`, R`Área: \(10{,}023^2 \approx 100{,}46\,\text{cm}^2\)`] },
    { level: 4, title: 'Chapa perfurada',
      stmt: R`Uma placa metálica com \(\beta = 25\times10^{-6}\,{}^\circ\text{C}^{-1}\) contém um orifício retangular de área \(4{,}0\,\text{cm}^2\). Após um aquecimento de \(\Delta T = 400\,{}^\circ\text{C}\), a área do orifício será:`,
      fig: F.chapa({ hole: '4,0 cm²', label: 'β = 25×10⁻⁶ °C⁻¹', temp: 'ΔT = 400 °C', hot: true }),
      opts: [R`\(3{,}96\,\text{cm}^2\)`, R`\(4{,}04\,\text{cm}^2\)`, R`\(4{,}4\,\text{cm}^2\)`, R`\(4{,}004\,\text{cm}^2\)`], ans: 1,
      sol: [R`O orifício dilata como se fosse feito do material da placa.`, R`Variação da área do furo: \(\Delta A_{\text{furo}} = 4{,}0 \cdot 25\times10^{-6} \cdot 400 = 0{,}04\,\text{cm}^2\)`, R`Área final do furo: \(A_{\text{furo}} = 4{,}0 + 0{,}04 = 4{,}04\,\text{cm}^2\)`, R`<b>Atenção:</b> \(3{,}96\) seria o furo diminuindo, o que é errado.`] },
    { level: 4, title: 'Variação percentual',
      stmt: R`Uma chapa metálica tem sua área aumentada em \(0{,}1\,\%\) quando sua temperatura sobe \(25\,{}^\circ\text{C}\). O coeficiente de dilatação <b>linear</b> do metal é:`,
      opts: [R`\(2\times10^{-5}\,{}^\circ\text{C}^{-1}\)`, R`\(4\times10^{-5}\,{}^\circ\text{C}^{-1}\)`, R`\(1\times10^{-5}\,{}^\circ\text{C}^{-1}\)`, R`\(4\times10^{-6}\,{}^\circ\text{C}^{-1}\)`], ans: 0,
      sol: [R`Variação relativa: \(\dfrac{\Delta A}{A_0} = \beta\,\Delta T\)`, R`Porcentagem em decimal: \(0{,}1\,\% = 10^{-3}\)`, R`Coeficiente superficial: \(\beta = \dfrac{10^{-3}}{25} = 4\times10^{-5}\,{}^\circ\text{C}^{-1}\)`, R`Coeficiente linear: \(\alpha = \dfrac{\beta}{2} = 2\times10^{-5}\,{}^\circ\text{C}^{-1}\)`, R`<b>Atenção:</b> \(4\times10^{-5}\) é o \(\beta\); a pergunta pede \(\alpha\).`] },
    { level: 4, src: 'Estilo vestibular', title: 'Encaixando um anel num eixo',
      stmt: R`Um anel de aço (\(\alpha = 11\times10^{-6}\,{}^\circ\text{C}^{-1}\)) tem diâmetro interno de \(4{,}99\,\text{cm}\) a \(20\,{}^\circ\text{C}\) e precisa ser encaixado num eixo de \(5{,}00\,\text{cm}\) de diâmetro. A temperatura mínima, aproximada, a que o anel deve ser aquecido é:`,
      fig: F.anel(),
      opts: [R`\(111\,{}^\circ\text{C}\)`, R`\(182\,{}^\circ\text{C}\)`, R`\(202\,{}^\circ\text{C}\)`, R`\(91\,{}^\circ\text{C}\)`], ans: 2,
      sol: [R`O furo do anel dilata como se fosse de aço.`, R`O diâmetro é um comprimento: use \(\alpha\).`, R`Aumento necessário: \(\Delta D = 5{,}00 - 4{,}99 = 0{,}01\,\text{cm}\)`, R`Isolando \(\Delta T\): \(\Delta T = \dfrac{\Delta D}{D_0\,\alpha} = \dfrac{0{,}01}{4{,}99 \cdot 11\times10^{-6}} \approx 182\,{}^\circ\text{C}\)`, R`Temperatura final: \(T = 20 + 182 \approx 202\,{}^\circ\text{C}\)`, R`<b>Atenção:</b> \(182\) é o \(\Delta T\), não a temperatura final.`] }
  ];

  /* ---------------- ÁREA 3 — VOLUMÉTRICA ---------------- */
  Q.volumetrica = [
    { level: 1, title: 'Coeficiente volumétrico',
      stmt: R`Para um sólido isotrópico, o coeficiente de dilatação volumétrica \(\gamma\) se relaciona com o linear \(\alpha\) por:`,
      opts: [R`\(\gamma = \alpha\)`, R`\(\gamma = 2\alpha\)`, R`\(\gamma = 3\alpha\)`, R`\(\gamma = \alpha^3\)`], ans: 2,
      sol: [R`O volume tem três dimensões; cada uma dilata com \(\alpha\).`, R`Aproximação: \((1+\alpha\Delta T)^3 \approx 1 + 3\alpha\Delta T\)`, R`Logo: \(\gamma = 3\alpha\)`, R`<b>Atenção:</b> não é \(\alpha^3\).`] },
    { level: 1, title: 'Densidade e aquecimento',
      stmt: R`Uma esfera de cobre é aquecida. Sua massa e sua densidade, respectivamente:`,
      fig: F.esfera({ label: 'cobre', t0: '20 °C', t1: '200 °C' }),
      opts: ['aumenta e aumenta', 'não muda e diminui', 'não muda e aumenta', 'diminui e diminui'], ans: 1,
      sol: [R`A quantidade de matéria não muda: a <b>massa é constante</b>.`, R`O volume aumenta.`, R`Densidade: \(d = \dfrac{m}{V}\)`, R`Logo, a densidade <b>diminui</b>.`] },
    { level: 2, title: 'Cubo aquecido',
      stmt: R`Um cubo metálico de volume \(V_0 = 1000\,\text{cm}^3\) tem \(\gamma = 30\times10^{-6}\,{}^\circ\text{C}^{-1}\). Aquecido em \(100\,{}^\circ\text{C}\), seu volume aumenta:`,
      fig: F.cubo({ a: 'a₀ = 10 cm', label: 'V₀ = 1000 cm³', temp: 'ΔT = 100 °C', hot: true }),
      opts: [R`\(0{,}3\,\text{cm}^3\)`, R`\(3\,\text{cm}^3\)`, R`\(30\,\text{cm}^3\)`, R`\(1\,\text{cm}^3\)`], ans: 1,
      sol: [R`Equação: \(\Delta V = V_0\,\gamma\,\Delta T\)`, R`Substituindo: \(\Delta V = 1000 \cdot 30\times10^{-6} \cdot 100 = 3\,\text{cm}^3\)`] },
    { level: 2, title: 'Convertendo coeficientes',
      stmt: R`Um material tem \(\alpha = 10\times10^{-6}\,{}^\circ\text{C}^{-1}\). Seu coeficiente volumétrico é:`,
      opts: [R`\(30\times10^{-6}\,{}^\circ\text{C}^{-1}\)`, R`\(20\times10^{-6}\,{}^\circ\text{C}^{-1}\)`, R`\(10^{-15}\,{}^\circ\text{C}^{-1}\)`, R`\(3{,}3\times10^{-6}\,{}^\circ\text{C}^{-1}\)`], ans: 0,
      sol: [R`Coeficiente volumétrico: \(\gamma = 3\alpha = 3 \cdot 10\times10^{-6} = 30\times10^{-6}\,{}^\circ\text{C}^{-1}\)`] },
    { level: 3, title: 'Esfera de cobre',
      stmt: R`Uma esfera maciça de cobre (\(\alpha = 17\times10^{-6}\,{}^\circ\text{C}^{-1}\)) tem volume de \(500\,\text{cm}^3\) a \(20\,{}^\circ\text{C}\). Aquecida até \(220\,{}^\circ\text{C}\), seu volume aumenta:`,
      fig: F.esfera({ label: 'V₀ = 500 cm³', t0: '20 °C', t1: '220 °C' }),
      opts: [R`\(1{,}7\,\text{cm}^3\)`, R`\(3{,}4\,\text{cm}^3\)`, R`\(5{,}1\,\text{cm}^3\)`, R`\(51\,\text{cm}^3\)`], ans: 2,
      sol: [R`Coeficiente volumétrico: \(\gamma = 3\alpha = 51\times10^{-6}\,{}^\circ\text{C}^{-1}\)`, R`Variação de temperatura: \(\Delta T = 220 - 20 = 200\,{}^\circ\text{C}\)`, R`Variação de volume: \(\Delta V = 500 \cdot 51\times10^{-6} \cdot 200 = 5{,}1\,\text{cm}^3\)`, R`<b>Atenção:</b> \(1{,}7\) usa \(\alpha\); \(3{,}4\) usa \(2\alpha\).`] },
    { level: 3, title: 'Aumento percentual de volume',
      stmt: R`Um bloco de ferro (\(\alpha = 12\times10^{-6}\,{}^\circ\text{C}^{-1}\)) é aquecido em \(200\,{}^\circ\text{C}\). Seu volume aumenta, em porcentagem:`,
      fig: F.cubo({ label: 'ferro', temp: 'ΔT = 200 °C', hot: true }),
      opts: [R`\(0{,}24\,\%\)`, R`\(0{,}48\,\%\)`, R`\(7{,}2\,\%\)`, R`\(0{,}72\,\%\)`], ans: 3,
      sol: [R`Variação relativa: \(\dfrac{\Delta V}{V_0} = \gamma\,\Delta T = 3 \cdot 12\times10^{-6} \cdot 200 = 7{,}2\times10^{-3}\)`, R`Em porcentagem: \(7{,}2\times10^{-3} = 0{,}72\,\%\)`] },
    { level: 4, src: 'Estilo vestibular', title: 'Densidade a alta temperatura',
      stmt: R`Um metal tem densidade \(8{,}0\,\text{g/cm}^3\) a \(20\,{}^\circ\text{C}\) e \(\alpha = 20\times10^{-6}\,{}^\circ\text{C}^{-1}\). Sua densidade a \(520\,{}^\circ\text{C}\) é, aproximadamente:`,
      fig: F.cubo({ label: 'd₀ = 8,0 g/cm³', temp: '20 → 520 °C', hot: true }),
      opts: [R`\(8{,}24\,\text{g/cm}^3\)`, R`\(7{,}77\,\text{g/cm}^3\)`, R`\(7{,}52\,\text{g/cm}^3\)`, R`\(8{,}00\,\text{g/cm}^3\)`], ans: 1,
      sol: [R`Coeficiente volumétrico: \(\gamma = 3\alpha = 60\times10^{-6}\,{}^\circ\text{C}^{-1}\)`, R`Variação de temperatura: \(\Delta T = 520 - 20 = 500\,{}^\circ\text{C}\)`, R`Produto: \(\gamma\Delta T = 60\times10^{-6} \cdot 500 = 0{,}03\)`, R`Massa constante: \(d = \dfrac{d_0}{1+\gamma\Delta T}\)`, R`Substituindo: \(d = \dfrac{8{,}0}{1{,}03} \approx 7{,}77\,\text{g/cm}^3\)`, R`<b>Atenção:</b> \(8{,}24\) multiplica em vez de dividir.`] },
    { level: 4, title: 'Aresta x volume',
      stmt: R`A aresta de um cubo aumenta \(0{,}1\,\%\) ao ser aquecido. O volume do cubo aumenta aproximadamente:`,
      fig: F.cubo({ a: 'a₀ → 1,001 a₀', right: 'V = a³' }),
      opts: [R`\(0{,}1\,\%\)`, R`\(0{,}2\,\%\)`, R`\(0{,}3\,\%\)`, R`\(0{,}001\,\%\)`], ans: 2,
      sol: [R`Aumento da aresta: \(\alpha\Delta T = 0{,}001\)`, R`Aumento do volume: \(\gamma\Delta T = 3\alpha\Delta T = 0{,}003 = 0{,}3\,\%\)`, R`Conferindo: \(1{,}001^3 = 1{,}003003\ldots \approx 1{,}003\)`] },
    { level: 4, src: 'Estilo vestibular', title: 'Cavidade de uma esfera oca',
      stmt: R`Uma esfera oca de aço (\(\alpha = 11\times10^{-6}\,{}^\circ\text{C}^{-1}\)) tem uma cavidade interna de \(100\,\text{cm}^3\). Se a esfera for aquecida em \(100\,{}^\circ\text{C}\), o volume da cavidade:`,
      fig: F.esfera({ label: 'oca · cavidade 100 cm³', t0: '', t1: 'ΔT = 100 °C' }),
      opts: [R`diminui \(0{,}33\,\text{cm}^3\)`, R`aumenta \(0{,}33\,\text{cm}^3\)`, R`não varia`, R`aumenta \(0{,}11\,\text{cm}^3\)`], ans: 1,
      sol: [R`A cavidade dilata como se fosse feita de aço.`, R`Variação: \(\Delta V = 100 \cdot (3 \cdot 11\times10^{-6}) \cdot 100 = 0{,}33\,\text{cm}^3\)`, R`A cavidade <b>aumenta</b>.`] }
  ];

  /* ---------------- ÁREA 4 — LÍQUIDOS ---------------- */
  Q.liquidos = [
    { level: 1, title: 'Por que transborda?',
      stmt: R`Um frasco de vidro completamente cheio de álcool é aquecido e parte do álcool transborda. Isso acontece porque:`,
      fig: F.frasco({ label: 'álcool', heat: true, over: true }),
      opts: ['o vidro contrai ao ser aquecido', 'o álcool dilata mais que o vidro', 'o álcool evapora e empurra o líquido', 'somente o líquido dilata; o vidro não'], ans: 1,
      sol: [R`O frasco também dilata.`, R`Mas o líquido dilata mais: \(\gamma_{\text{líquido}} > \gamma_{\text{vidro}}\).`, R`O excesso de líquido transborda.`] },
    { level: 1, title: 'Real e aparente',
      stmt: R`Qual relação entre os coeficientes de dilatação está correta?`,
      opts: [R`\(\gamma_{\text{real}} = \gamma_{\text{rec}} - \gamma_{\text{ap}}\)`, R`\(\gamma_{\text{ap}} = \gamma_{\text{real}} + \gamma_{\text{rec}}\)`, R`\(\gamma_{\text{real}} = \gamma_{\text{rec}} + \gamma_{\text{ap}}\)`, R`\(\gamma_{\text{real}} = \gamma_{\text{rec}} \cdot \gamma_{\text{ap}}\)`], ans: 2,
      sol: [R`Parte da dilatação do líquido ocupa o espaço extra do frasco: \(\Delta V_{\text{rec}}\).`, R`O resto transborda: \(\Delta V_{\text{ap}}\).`, R`Somando: \(\Delta V_{\text{real}} = \Delta V_{\text{rec}} + \Delta V_{\text{ap}}\)`, R`Para os coeficientes: \(\gamma_{\text{real}} = \gamma_{\text{rec}} + \gamma_{\text{ap}}\)`] },
    { level: 2, title: 'Volume extravasado',
      stmt: R`Um recipiente totalmente cheio contém \(200\,\text{cm}^3\) de um líquido cujo coeficiente de dilatação <b>aparente</b> é \(1{,}5\times10^{-4}\,{}^\circ\text{C}^{-1}\). Aquecendo o conjunto em \(50\,{}^\circ\text{C}\), transbordam:`,
      fig: F.frasco({ label: '200 cm³', temp: 'ΔT = 50 °C', heat: true, over: true, overTxt: '?' }),
      opts: [R`\(1{,}5\,\text{cm}^3\)`, R`\(15\,\text{cm}^3\)`, R`\(0{,}15\,\text{cm}^3\)`, R`\(3\,\text{cm}^3\)`], ans: 0,
      sol: [R`O que transborda é a dilatação aparente: \(\Delta V_{\text{ap}} = V_0\,\gamma_{\text{ap}}\,\Delta T\)`, R`Substituindo: \(\Delta V_{\text{ap}} = 200 \cdot 1{,}5\times10^{-4} \cdot 50 = 1{,}5\,\text{cm}^3\)`] },
    { level: 2, src: 'Estilo ENEM', title: 'Hora de abastecer',
      stmt: R`Nos postos, o combustível é vendido por litro (volume). Considerando apenas a dilatação térmica, para levar a <b>maior massa</b> de combustível pelo mesmo preço, o motorista deve abastecer:`,
      opts: ['ao meio-dia, com o combustível quente e mais denso', 'de madrugada, com o combustível mais frio e mais denso', 'em qualquer horário: a massa por litro não muda', 'ao meio-dia, pois o combustível quente tem mais massa'], ans: 1,
      sol: [R`A massa não muda; o volume aumenta com a temperatura.`, R`Densidade: \(d = \dfrac{m}{V}\)`, R`No calor, a densidade diminui.`, R`Combustível frio é mais denso: cada litro tem <b>mais massa</b>.`] },
    { level: 3, title: 'Mercúrio em frasco de vidro',
      stmt: R`Um frasco de vidro (\(\alpha_{\text{vidro}} = 9\times10^{-6}\,{}^\circ\text{C}^{-1}\)) está totalmente cheio com \(1000\,\text{cm}^3\) de mercúrio (\(\gamma_{\text{Hg}} = 180\times10^{-6}\,{}^\circ\text{C}^{-1}\)). Aquecendo o conjunto em \(100\,{}^\circ\text{C}\), o volume de mercúrio que transborda é:`,
      fig: F.frasco({ label: 'mercúrio', temp: 'ΔT = 100 °C', heat: true, over: true, overTxt: '?' }),
      opts: [R`\(18\,\text{cm}^3\)`, R`\(15{,}3\,\text{cm}^3\)`, R`\(17{,}1\,\text{cm}^3\)`, R`\(2{,}7\,\text{cm}^3\)`], ans: 1,
      sol: [R`<b>Atenção:</b> foi dado o \(\alpha\) do vidro.`, R`O frasco dilata em volume: \(\gamma_{\text{rec}} = 3\alpha = 27\times10^{-6}\,{}^\circ\text{C}^{-1}\)`, R`Coeficiente aparente: \(\gamma_{\text{ap}} = 180 - 27 = 153\times10^{-6}\,{}^\circ\text{C}^{-1}\)`, R`Volume que transborda: \(\Delta V_{\text{ap}} = 1000 \cdot 153\times10^{-6} \cdot 100 = 15{,}3\,\text{cm}^3\)`, R`Conferindo (real = frasco + aparente): \(18 = 2{,}7 + 15{,}3\)`] },
    { level: 3, title: 'Descobrindo a dilatação real',
      stmt: R`Um recipiente de \(400\,\text{cm}^3\) (\(\gamma_{\text{rec}} = 3\times10^{-5}\,{}^\circ\text{C}^{-1}\)) está cheio de um líquido. Aquecido em \(100\,{}^\circ\text{C}\), transbordam \(6\,\text{cm}^3\). O coeficiente de dilatação <b>real</b> do líquido é:`,
      fig: F.frasco({ label: '400 cm³', temp: 'ΔT = 100 °C', heat: true, over: true, overTxt: '6 cm³' }),
      opts: [R`\(1{,}5\times10^{-4}\,{}^\circ\text{C}^{-1}\)`, R`\(1{,}2\times10^{-4}\,{}^\circ\text{C}^{-1}\)`, R`\(1{,}8\times10^{-4}\,{}^\circ\text{C}^{-1}\)`, R`\(3\times10^{-5}\,{}^\circ\text{C}^{-1}\)`], ans: 2,
      sol: [R`Coeficiente aparente: \(\gamma_{\text{ap}} = \dfrac{\Delta V_{\text{ap}}}{V_0\,\Delta T} = \dfrac{6}{400 \cdot 100} = 1{,}5\times10^{-4}\,{}^\circ\text{C}^{-1}\)`, R`Coeficiente real: \(\gamma_{\text{real}} = \gamma_{\text{ap}} + \gamma_{\text{rec}} = 1{,}5\times10^{-4} + 0{,}3\times10^{-4} = 1{,}8\times10^{-4}\,{}^\circ\text{C}^{-1}\)`] },
    { level: 4, src: 'Estilo ENEM', title: 'Caminhão-tanque',
      stmt: R`Um caminhão-tanque é carregado com \(30\,000\,\text{L}\) de gasolina a \(10\,{}^\circ\text{C}\) e a descarrega numa cidade onde a temperatura é \(30\,{}^\circ\text{C}\). Com \(\gamma_{\text{gasolina}} = 1{,}1\times10^{-3}\,{}^\circ\text{C}^{-1}\) (despreze a dilatação do tanque), o volume entregue é maior que o carregado em:`,
      fig: F.tanque(),
      opts: [R`\(66\,\text{L}\)`, R`\(330\,\text{L}\)`, R`\(6600\,\text{L}\)`, R`\(660\,\text{L}\)`], ans: 3,
      sol: [R`Equação: \(\Delta V = V_0\,\gamma\,\Delta T\)`, R`Substituindo: \(\Delta V = 30\,000 \cdot 1{,}1\times10^{-3} \cdot 20 = 660\,\text{L}\)`, R`A massa é a mesma; só o volume aumentou.`] },
    { level: 4, title: 'Anomalia da água',
      stmt: R`Em regiões muito frias, lagos congelam apenas na superfície e peixes sobrevivem no fundo. Isso ocorre porque:`,
      fig: F.lago(),
      opts: ['o gelo é mais denso que a água e afunda, aquecendo o fundo', 'a água tem densidade máxima a 4 °C e essa água fica no fundo', 'a água do fundo é salgada e não congela', 'o calor da Terra mantém o fundo a 20 °C'], ans: 1,
      sol: [R`Entre \(0\) e \(4\,{}^\circ\text{C}\), a água <b>contrai</b> ao ser aquecida.`, R`A densidade da água é máxima a \(4\,{}^\circ\text{C}\).`, R`A água a \(4\,{}^\circ\text{C}\), mais densa, fica no fundo.`, R`A água mais fria sobe e congela na superfície.`, R`O gelo flutua e isola o lago.`] },
    { level: 4, src: 'Estilo FUVEST', title: 'Volume vazio constante',
      stmt: R`Um recipiente de vidro (\(\gamma = 27\times10^{-6}\,{}^\circ\text{C}^{-1}\)) tem capacidade de \(1000\,\text{cm}^3\). Quanto mercúrio (\(\gamma = 180\times10^{-6}\,{}^\circ\text{C}^{-1}\)) deve ser colocado para que o volume da parte vazia <b>não mude</b> com a temperatura?`,
      fig: F.frasco({ label: 'Hg', temp: '' }),
      opts: [R`\(150\,\text{cm}^3\)`, R`\(270\,\text{cm}^3\)`, R`\(850\,\text{cm}^3\)`, R`\(667\,\text{cm}^3\)`], ans: 0,
      sol: [R`Volume vazio constante: mercúrio e frasco dilatam o mesmo volume.`, R`Condição: \(\Delta V_{\text{Hg}} = \Delta V_{\text{rec}}\)`, R`Substituindo: \(V_{\text{Hg}} \cdot 180 \cdot \Delta T = 1000 \cdot 27 \cdot \Delta T\)`, R`Resolvendo: \(V_{\text{Hg}} = \dfrac{27\,000}{180} = 150\,\text{cm}^3\)`] }
  ];

  /* ---------------- ÁREA 5 — APLICAÇÕES ---------------- */
  Q.aplicacoes = [
    { level: 1, title: 'Fios de alta tensão',
      stmt: R`Os fios da rede elétrica são instalados com uma pequena “barriga” (folga). Essa folga serve para:`,
      fig: F.fios(),
      opts: ['deixar os fios mais bonitos', 'evitar que, ao contrair no frio, os fios fiquem esticados demais e rompam', 'aumentar a corrente elétrica', 'evitar que os fios dilatem no verão'], ans: 1,
      sol: [R`No frio, os fios contraem.`, R`Sem folga, ficariam esticados demais.`, R`Poderiam romper ou derrubar as torres.`] },
    { level: 1, title: 'Juntas de dilatação',
      stmt: R`Pontes e viadutos têm pequenas fendas entre as placas de concreto. Sua função é:`,
      fig: F.ponte(),
      opts: ['escoar a água da chuva', 'reduzir o peso da ponte', 'permitir que as placas dilatem sem se empurrar e rachar', 'servir de quebra-molas'], ans: 2,
      sol: [R`No calor, as placas dilatam.`, R`As juntas dão espaço para essa dilatação.`, R`Evitam trincas e deformações.`] },
    { level: 2, title: 'Lâmina aquecida',
      stmt: R`Uma lâmina bimetálica tem alumínio em cima e cobre embaixo (\(\alpha_{\text{Al}} > \alpha_{\text{Cu}}\)), retilínea a \(20\,{}^\circ\text{C}\). Ao ser aquecida, ela se curva:`,
      fig: F.bimetalAB().replace('metal A (α maior)', 'alumínio (α maior)').replace('metal B (α menor)', 'cobre (α menor)'),
      opts: ['para cima, para o lado do alumínio', 'para baixo, para o lado do cobre', 'não se curva, só aumenta', 'torce em espiral'], ans: 1,
      sol: [R`O alumínio dilata mais.`, R`Ele fica do lado de <b>fora</b> da curva (raio maior).`, R`A lâmina curva-se para o lado do <b>cobre</b>: para baixo.`] },
    { level: 3, title: 'Lâmina resfriada',
      stmt: R`A mesma lâmina (alumínio em cima, cobre embaixo) agora é resfriada a \(-20\,{}^\circ\text{C}\). Ela se curva:`,
      fig: F.bimetalAB().replace('metal A (α maior)', 'alumínio (α maior)').replace('metal B (α menor)', 'cobre (α menor)'),
      opts: ['para baixo, para o lado do cobre', 'não se curva', 'para cima, para o lado do alumínio', 'para baixo, para o lado do alumínio'], ans: 2,
      sol: [R`No resfriamento, o alumínio contrai mais.`, R`Ele fica do lado de <b>dentro</b> da curva (raio menor).`, R`A lâmina curva-se para o lado do <b>alumínio</b>: para cima.`] },
    { level: 3, title: 'Tampa emperrada',
      stmt: R`Para abrir um pote de vidro com tampa metálica emperrada, costuma-se mergulhar a tampa em água quente. Isso funciona porque:`,
      fig: F.pote(),
      opts: ['o metal dilata mais que o vidro, folgando a tampa', 'o vidro dilata mais que o metal', 'a água quente lubrifica a rosca', 'o metal contrai com o calor'], ans: 0,
      sol: [R`O metal dilata mais que o vidro: \(\alpha_{\text{metal}} > \alpha_{\text{vidro}}\).`, R`A tampa aumenta mais que a boca do pote.`, R`Surge uma folga que facilita a abertura.`] },
    { level: 4, src: 'Estilo FUVEST / UFMG', title: 'Disjuntor térmico',
      stmt: R`Uma lâmina bimetálica é formada por duas tiras \(A\) e \(B\) soldadas a \(20\,{}^\circ\text{C}\), com \(\alpha_A > \alpha_B\), e faz parte de um disjuntor. Sobre o funcionamento, é correto afirmar:`,
      fig: F.disjuntor(),
      opts: ['A corrente esfria a lâmina, que se curva para o lado de A e fecha o circuito.', 'Com sobrecarga, a lâmina aquece por efeito Joule, curva-se para o lado de B e se afasta do contato, abrindo o circuito.', 'A lâmina só funciona com resfriamento, pois metais não dilatam com corrente elétrica.', 'Com sobrecarga, a lâmina curva-se para o lado de A, pois A dilata menos.'], ans: 1,
      sol: [R`(a) Aquecimento: A dilata mais que B.`, R`A fica do lado de fora da curva: a lâmina curva-se para o lado de <b>B</b>.`, R`(b) Resfriamento: A contrai mais que B.`, R`A fica do lado de dentro da curva: a lâmina curva-se para o lado de <b>A</b>.`, R`(c) Sobrecarga: a corrente aquece a lâmina (efeito Joule).`, R`A lâmina curva-se e se afasta do contato.`, R`O circuito <b>abre</b> e a corrente é interrompida.`] },
    { level: 4, title: 'Projetando um termostato',
      stmt: R`Num termostato, a lâmina bimetálica fica <b>apoiada sobre</b> um contato elétrico (contato embaixo da ponta). Deseja-se que o circuito <b>abra ao aquecer</b>. Dispondo de latão (\(\alpha = 19\times10^{-6}\)) e ferro (\(\alpha = 12\times10^{-6}\)), a montagem correta é:`,
      fig: F.bimetalAB().replace('metal A (α maior)', 'camada de cima: ?').replace('metal B (α menor)', 'camada de baixo: ?'),
      opts: ['latão em cima e ferro embaixo', 'ferro em cima e latão embaixo', 'latão nas duas camadas', 'qualquer ordem funciona'], ans: 1,
      sol: [R`Para abrir, a ponta precisa <b>subir</b> (o contato está embaixo).`, R`No aquecimento, a lâmina curva-se para o lado do metal de <b>menor</b> \(\alpha\).`, R`O ferro (menor \(\alpha\)) deve ficar <b>em cima</b>.`, R`Montagem: ferro em cima, latão embaixo.`] }
  ];

  /* =========================================================
     Renderização
     ========================================================= */
  const LEVELS = { 1: ['Simplificada', 'conceitos e definições'], 2: ['Fácil', 'aplicação direta da fórmula'], 3: ['Média', 'conversões e duas etapas'], 4: ['Difícil', 'vestibulares (ENEM, FUVEST, UFMG) e desafios'] };
  const LETTERS = 'ABCD';
  let qid = 0;
  const score = {};   // por área: { ok, done }

  function updateScores(){
    let ok = 0, total = 0;
    Object.keys(Q).forEach(a => {
      const s = score[a]; total += Q[a].length; ok += s.ok;
      const el = document.querySelector(`.exercises[data-area="${a}"] .ex-score`);
      if (el) el.innerHTML = `Acertos: <b>${s.ok}</b> de ${Q[a].length} · respondidas: ${s.done}`;
    });
    const g = document.getElementById('globalScore'), t = document.getElementById('globalTotal');
    if (g) g.textContent = ok; if (t) t.textContent = total;
  }

  /* Um passo da resolução: o texto fica à esquerda e cada equação
     (fórmula com =, ⇒ ou ≈) vai para uma linha própria, centralizada. */
  const isEq = m => /=|\\Rightarrow|\\approx|\\dfrac/.test(m);
  function stepHTML(str){
    const parts = str.split(/(\\\([\s\S]*?\\\))/);
    const out = []; let line = '';
    const flush = () => {
      const t = line.replace(/^[\s,.;:⇒]+/, '').replace(/[\s,;]+$/, '').trim();
      if (t && !/^[\s.,;:()⇒]*$/.test(t)) out.push(`<div class="st">${t}</div>`);
      line = '';
    };
    parts.forEach(seg => {
      const m = seg.match(/^\\\(([\s\S]*)\\\)$/);
      if (m && isEq(m[1])){ flush(); out.push(`<div class="eq">\\[${m[1]}\\]</div>`); }
      else line += seg;
    });
    flush();
    return out.join('');
  }

  function cardHTML(q, n){
    const id = `q${++qid}`;
    return `<article class="q" data-level="${q.level}" id="${id}" aria-labelledby="${id}-t">
      <div class="q-top">Questão ${n}<span class="sep">·</span>${LEVELS[q.level][0]}${q.src ? `<span class="sep">·</span>${q.src}` : ''}</div>
      <h5 id="${id}-t">${q.title}</h5>
      <p class="stmt">${q.stmt}</p>
      ${q.fig ? `<figure class="fig">${q.fig}</figure>` : ''}
      <div class="opts" role="group" aria-label="Alternativas">
        ${q.opts.map((o, i) => `<button type="button" class="opt" data-i="${i}"><span class="letter">${LETTERS[i]}</span><span>${o}</span></button>`).join('')}
      </div>
      <div class="feedback" aria-live="polite"></div>
      <div class="q-actions">
        <button type="button" class="acc-btn" aria-expanded="false" aria-controls="${id}-sol"><span>Ver resolução passo a passo</span></button>
        <button type="button" class="retry" hidden>Tentar de novo</button>
      </div>
      <div class="solution" id="${id}-sol" hidden>
        <ol>${q.sol.map(s => `<li>${stepHTML(s)}</li>`).join('')}</ol>
        <div class="ans">Resposta: alternativa ${LETTERS[q.ans]}${q.final ? `<div class="eq">${q.final.replace(/^\\\(/, '\\[').replace(/\\\)$/, '\\]')}</div>` : ''}</div>
      </div>
    </article>`;
  }

  function build(container){
    const area = container.dataset.area, list = Q[area];
    if (!list) return;
    score[area] = { ok: 0, done: 0 };
    let n = 0, html = `<div class="ex-toolbar">
      <div class="filters" role="group" aria-label="Filtrar por nível">
        <button type="button" data-f="all" aria-pressed="true">Todas</button>
        ${[1, 2, 3, 4].map(l => `<button type="button" data-f="${l}" aria-pressed="false">${LEVELS[l][0]}</button>`).join('')}
      </div><div class="ex-score"></div></div>`;
    [1, 2, 3, 4].forEach(l => {
      const qs = list.filter(q => q.level === l);
      if (!qs.length) return;
      html += `<div class="level-block" data-level="${l}"><div class="level-title"><span class="dot" style="background:var(--lvl${l})"></span>${LEVELS[l][0]} <small>· ${LEVELS[l][1]}</small></div>`;
      qs.forEach(q => { html += cardHTML(q, ++n); });
      html += `</div>`;
    });
    container.innerHTML = html;

    // filtros
    container.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => {
      container.querySelectorAll('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
      container.querySelectorAll('.level-block').forEach(bl => { bl.hidden = !(b.dataset.f === 'all' || bl.dataset.level === b.dataset.f); });
    }));

    // questões
    const cards = container.querySelectorAll('.q');
    let k = 0;
    [1, 2, 3, 4].forEach(l => list.filter(q => q.level === l).forEach(q => {
      const card = cards[k++];
      const opts = card.querySelectorAll('.opt'), fb = card.querySelector('.feedback');
      const acc = card.querySelector('.acc-btn'), sol = card.querySelector('.solution'), retry = card.querySelector('.retry');
      let answered = false, wasRight = false;
      opts.forEach(btn => btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const i = +btn.dataset.i;
        wasRight = i === q.ans;
        opts.forEach(o => { o.disabled = true; });
        opts[q.ans].classList.add('correct');
        if (!wasRight) btn.classList.add('wrong');
        fb.className = 'feedback ' + (wasRight ? 'ok' : 'no');
        fb.textContent = wasRight ? 'Correto. Confira a resolução para revisar o raciocínio.' : `Incorreto. A correta é a alternativa ${LETTERS[q.ans]}. Veja a resolução passo a passo.`;
        score[area].done++; if (wasRight) score[area].ok++;
        retry.hidden = false;
        updateScores();
      }));
      retry.addEventListener('click', () => {
        answered = false; score[area].done--; if (wasRight) score[area].ok--;
        opts.forEach(o => { o.disabled = false; o.classList.remove('correct', 'wrong'); });
        fb.textContent = ''; fb.className = 'feedback'; retry.hidden = true;
        updateScores();
      });
      acc.addEventListener('click', () => {
        const open = acc.getAttribute('aria-expanded') === 'true';
        acc.setAttribute('aria-expanded', !open);
        acc.firstElementChild.textContent = open ? 'Ver resolução passo a passo' : 'Ocultar resolução';
        sol.hidden = open;
      });
    }));
  }

  window.initExercises = function(){
    document.querySelectorAll('.exercises[data-area]').forEach(build);
    updateScores();
    const total = Object.values(Q).reduce((s, l) => s + l.length, 0);
    const chip = document.getElementById('chipQ'); if (chip) chip.textContent = `${total} questões resolvidas`;
  };
  window.QUESTOES = Q;
})();
