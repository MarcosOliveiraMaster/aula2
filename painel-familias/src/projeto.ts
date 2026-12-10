// Dados FICTÍCIOS e genéricos que documentam o processo do projeto
// (Design Thinking + Sistemas de Informação). Servem apenas para demonstração.
import type { Entidade, Entrevista, Formato, Requisito, ResumoSemanal, TarefaTeste } from './types';

export const resumoSemanal: ResumoSemanal = {
  semana: '08/12 a 12/12',
  aulasPrevistas: 3,
  aulasRealizadas: 2,
  destaques: [
    'Resolveu sozinho os exercícios de força resultante (Física).',
    'Participação nota 5 na aula de 09/12.',
    'Média de Matemática subiu de 6,8 para 7,4 no mês.',
  ],
  pontosDeAtencao: [
    'Ainda erra sinais no discriminante (Bhaskara).',
    'Uma falta em Português ainda sem reposição.',
  ],
  habilidades: [
    { disciplina: 'Matemática', habilidade: 'Fatorar expressões com produtos notáveis', status: 'consolidada' },
    { disciplina: 'Matemática', habilidade: 'Resolver equações do 2º grau', status: 'desenvolvendo' },
    { disciplina: 'Física', habilidade: 'Aplicar as Leis de Newton em problemas', status: 'consolidada' },
    { disciplina: 'Física', habilidade: 'Decompor vetores', status: 'atencao' },
    { disciplina: 'Química', habilidade: 'Ler a tabela periódica', status: 'consolidada' },
  ],
  dicasEmCasa: [
    'Peça para ele explicar, com as próprias palavras, como chega ao Δ (delta).',
    'Reserve 20 minutos na quarta para a Lista 3 de Física.',
    'Combine a reposição de Português pelo botão “Solicitar reagendamento”.',
  ],
};

export const entrevistas: Entrevista[] = [
  { id: 'F1', perfil: 'familia', quem: 'Família A', contexto: 'Mãe, filho no 9º ano, 2 aulas/semana',
    citacao: 'Eu só descubro que ele está com dificuldade quando chega a nota da escola.',
    dores: ['Descobre problemas tarde', 'Sem registro do que foi visto'] },
  { id: 'F2', perfil: 'familia', quem: 'Família B', contexto: 'Pai, trabalha em turnos, filha no 1º ano EM',
    citacao: 'Não consigo falar com o professor no horário da aula. Queria algo para ler à noite.',
    dores: ['Horário incompatível', 'Prefere leitura assíncrona'] },
  { id: 'F3', perfil: 'familia', quem: 'Família C', contexto: 'Avó responsável, pouca familiaridade com apps',
    citacao: 'Se vier pelo WhatsApp eu leio. Aplicativo novo eu não instalo.',
    dores: ['Baixa familiaridade digital', 'Resistência a novo app'] },
  { id: 'F4', perfil: 'familia', quem: 'Família D', contexto: 'Mãe, dois filhos com aulas diferentes',
    citacao: 'Pago as aulas, mas não sei se estão funcionando.',
    dores: ['Sem evidência de evolução', 'Dúvida sobre o investimento'] },
  { id: 'F5', perfil: 'familia', quem: 'Família E', contexto: 'Pais separados, ambos acompanham',
    citacao: 'Cada um fica sabendo de uma parte. Precisávamos ver a mesma coisa.',
    dores: ['Informação fragmentada'] },
  { id: 'F6', perfil: 'familia', quem: 'Família F', contexto: 'Mãe, filho com TDAH',
    citacao: 'Mais do que a nota, eu quero saber se ele participou e se estava bem.',
    dores: ['Quer dados qualitativos'] },
  { id: 'P1', perfil: 'professor', quem: 'Professor(a) 1', contexto: 'Matemática, 18 alunos',
    citacao: 'Mando áudio para cada mãe depois da aula. Leva quase uma hora por dia.',
    dores: ['Retrabalho manual', 'Sem padrão de relato'] },
  { id: 'P2', perfil: 'professor', quem: 'Professor(a) 2', contexto: 'Ciências, 12 alunos',
    citacao: 'Se for um formulário de 1 minuto no fim da aula, eu preencho.',
    dores: ['Pouco tempo entre aulas'] },
  { id: 'P3', perfil: 'professor', quem: 'Professor(a) 3', contexto: 'Português, 9 alunos',
    citacao: 'Os pais perguntam a mesma coisa várias vezes porque não têm onde consultar.',
    dores: ['Perguntas repetidas', 'Sem histórico consultável'] },
];

// Afinidade: dores agrupadas com número de entrevistados que as citaram (de 9).
export const insights = [
  { tema: 'Não sabem o que foi trabalhado em cada aula', n: 7 },
  { tema: 'Só percebem dificuldades quando sai a nota da escola', n: 6 },
  { tema: 'Preferem receber pelo WhatsApp', n: 5 },
  { tema: 'Professores gastam tempo relatando um a um', n: 3 },
  { tema: 'Querem ver evolução ao longo dos meses', n: 5 },
];

export const swot = {
  forcas: ['Dados de aulas e agenda já existem na plataforma', 'Professores próximos das famílias', 'Canal de WhatsApp já usado'],
  fraquezas: ['Relatos hoje são informais e sem padrão', 'Equipe pequena de desenvolvimento', 'Nenhum histórico estruturado de desempenho'],
  oportunidades: ['Famílias dispostas a acompanhar mais de perto', 'Diferencial frente a concorrentes', 'Alinhamento com a ODS 4.1'],
  ameacas: ['Professores sem tempo para preencher relatórios', 'Baixa adesão a um app novo', 'Privacidade de dados de menores (LGPD)'],
};

export const formatos: Formato[] = [
  { nome: 'Relatório semanal', ideias: ['PDF por e-mail', 'Resumo das aulas da semana', 'Impressão opcional'],
    notas: { alcance: 3, esforcoProfessor: 3, riqueza: 4, custo: 4 } },
  { nome: 'Painel web', ideias: ['Histórico de aulas', 'Gráfico de evolução', 'Agenda e reagendamento'],
    notas: { alcance: 3, esforcoProfessor: 4, riqueza: 5, custo: 3 } },
  { nome: 'Resumo no WhatsApp', ideias: ['Mensagem curta semanal', 'Alerta de falta', 'Link para o painel'],
    notas: { alcance: 5, esforcoProfessor: 5, riqueza: 2, custo: 4 } },
];

export const criterios: { id: keyof Formato['notas']; nome: string; peso: number }[] = [
  { id: 'alcance', nome: 'Alcance das famílias', peso: 3 },
  { id: 'esforcoProfessor', nome: 'Baixo esforço do professor', peso: 3 },
  { id: 'riqueza', nome: 'Riqueza da informação', peso: 2 },
  { id: 'custo', nome: 'Baixo custo de desenvolvimento', peso: 1 },
];

export const tarefasTeste: TarefaTeste[] = [
  { tarefa: 'Descobrir o que foi visto na última aula', r1: 75, r2: 100, tempoSeg: 18 },
  { tarefa: 'Encontrar a tarefa de casa da semana', r1: 50, r2: 100, tempoSeg: 22 },
  { tarefa: 'Dizer se o aluno melhorou em Matemática', r1: 50, r2: 80, tempoSeg: 35 },
  { tarefa: 'Pedir o reagendamento de uma aula', r1: 25, r2: 80, tempoSeg: 41 },
];

export const rodadas = [
  { nome: 'Rodada 1', meio: 'Protótipo em papel / imagens', familias: 4, nota: 3.4 },
  { nome: 'Rodada 2', meio: 'Painel navegável (esta versão)', familias: 5, nota: 4.4 },
];

export const mudancas = [
  { antes: 'Notas de 1 a 5 em números', depois: 'Barras de nível, mais fáceis de ler' },
  { antes: 'Tarefa de casa escondida no relatório', depois: 'Tarefa destacada com ícone próprio' },
  { antes: 'Resumo só dentro do painel', depois: 'Mesmo resumo enviado no WhatsApp com link' },
  { antes: 'Reagendar por ligação', depois: 'Botão “Solicitar reagendamento” na agenda' },
];

export const feedbacks = [
  { quem: 'Família A', texto: 'O resumo da semana é a primeira coisa que eu quero ver. Está no lugar certo.' },
  { quem: 'Família C', texto: 'Pelo WhatsApp ficou ótimo. Abri o painel só quando quis ver o gráfico.' },
  { quem: 'Família D', texto: 'Senti falta de saber como ajudar em casa.' },
];

export const requisitos: Requisito[] = [
  { id: 'RF01', tipo: 'RF', descricao: 'Exibir o relatório de cada aula realizada (conteúdo, compreensão, participação, observação).', prioridade: 'Must', origem: 'F1, F4, P3', tela: 'Relatórios de aula' },
  { id: 'RF02', tipo: 'RF', descricao: 'Professor registra o relatório em formulário de até 1 minuto.', prioridade: 'Must', origem: 'P1, P2', tela: 'App do professor' },
  { id: 'RF03', tipo: 'RF', descricao: 'Gerar resumo semanal automático a partir dos relatórios.', prioridade: 'Must', origem: 'F2, F4', tela: 'Resumo semanal' },
  { id: 'RF04', tipo: 'RF', descricao: 'Enviar o resumo semanal e alertas de falta pelo WhatsApp.', prioridade: 'Must', origem: 'F3, F2', tela: 'Avisos' },
  { id: 'RF05', tipo: 'RF', descricao: 'Mostrar evolução mensal da média por disciplina.', prioridade: 'Should', origem: 'F4, F6', tela: 'Evolução' },
  { id: 'RF06', tipo: 'RF', descricao: 'Listar aulas futuras e permitir pedido de reagendamento.', prioridade: 'Should', origem: 'F2', tela: 'Agenda' },
  { id: 'RF07', tipo: 'RF', descricao: 'Permitir mais de um responsável por aluno com a mesma visão.', prioridade: 'Should', origem: 'F5', tela: 'Início' },
  { id: 'RF08', tipo: 'RF', descricao: 'Sugerir atividades para a família apoiar em casa.', prioridade: 'Could', origem: 'Teste rodada 2', tela: 'Resumo semanal' },
  { id: 'RNF01', tipo: 'RNF', descricao: 'Funcionar em celular, em telas a partir de 360 px.', prioridade: 'Must', origem: 'F2, F3', tela: 'Todas' },
  { id: 'RNF02', tipo: 'RNF', descricao: 'Acesso apenas do responsável vinculado ao aluno (LGPD).', prioridade: 'Must', origem: 'SWOT – ameaças', tela: 'Login' },
  { id: 'RNF03', tipo: 'RNF', descricao: 'Linguagem simples, sem jargão pedagógico.', prioridade: 'Must', origem: 'F3, F6', tela: 'Todas' },
  { id: 'RNF04', tipo: 'RNF', descricao: 'Consumir os dados da plataforma de aulas via API, sem cadastro duplicado.', prioridade: 'Should', origem: 'SWOT – forças', tela: 'Integração' },
];

export const historias = [
  'Como responsável, quero ler um resumo da semana no WhatsApp para saber como meu filho foi sem precisar abrir outro app.',
  'Como responsável, quero ver o que foi trabalhado em cada aula para acompanhar o conteúdo e cobrar a tarefa.',
  'Como professor, quero registrar a aula em menos de um minuto para não perder tempo entre atendimentos.',
  'Como coordenação, quero saber quais famílias leem os resumos para medir o engajamento.',
];

export const entidades: Entidade[] = [
  { nome: 'Responsavel', campos: ['PK id', 'nome', 'whatsapp', 'email'] },
  { nome: 'Aluno', campos: ['PK id', 'nome', 'serie', 'escola'] },
  { nome: 'AlunoResponsavel', campos: ['FK alunoId', 'FK responsavelId', 'parentesco'] },
  { nome: 'Professor', campos: ['PK id', 'nome', 'disciplinas'] },
  { nome: 'Aula', campos: ['PK id', 'FK alunoId', 'FK professorId', 'disciplina', 'data', 'duracaoMin', 'status'] },
  { nome: 'RelatorioAula', campos: ['PK/FK aulaId', 'conteudo', 'compreensao (1–5)', 'participacao (1–5)', 'tarefaDeCasa', 'observacao'] },
  { nome: 'ResumoSemanal', campos: ['PK id', 'FK alunoId', 'semana', 'texto', 'enviadoEm', 'lidoEm'] },
  { nome: 'Notificacao', campos: ['PK id', 'FK responsavelId', 'canal', 'titulo', 'texto', 'lida'] },
];

export const relacoes = [
  ['Aluno', 'N : N', 'Responsavel', 'via AlunoResponsavel'],
  ['Aluno', '1 : N', 'Aula', 'um aluno tem muitas aulas'],
  ['Professor', '1 : N', 'Aula', 'um professor dá muitas aulas'],
  ['Aula', '1 : 0..1', 'RelatorioAula', 'só aulas realizadas têm relatório'],
  ['Aluno', '1 : N', 'ResumoSemanal', 'um resumo por semana'],
  ['Responsavel', '1 : N', 'Notificacao', 'painel ou WhatsApp'],
];

export const indicadores = [
  { nome: 'Famílias que leem o resumo semanal', meta: '≥ 70%', atual: '78%' },
  { nome: 'Aulas com relatório preenchido', meta: '≥ 90%', atual: '92%' },
  { nome: 'Tempo do professor por relatório', meta: '≤ 1 min', atual: '48 s' },
  { nome: 'Famílias que dizem entender a evolução', meta: '≥ 80%', atual: '80%' },
];
