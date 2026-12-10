// Dados do projeto de extensão.
// - resumoSemanal: FICTÍCIO (demonstração das telas do painel).
// - Todo o resto: dados reais do projeto (Relatório Final). Onde não houve medição,
//   mostramos só a meta, sem resultado. Nomes de alunos e responsáveis são pseudônimos (LGPD).
import type { Entidade, Formato, Requisito, ResumoSemanal } from './types';

export const resumoSemanal: ResumoSemanal = {
  semana: '08/12 a 12/12',
  aulasPrevistas: 3,
  aulasRealizadas: 2,
  destaques: [
    'Relacionou os tipos de lesão aos esportes que pratica (Biologia).',
    'Participação nota 5 na aula de 09/12.',
    'Média de Matemática subiu de 6,8 para 7,4 no mês.',
  ],
  pontosDeAtencao: [
    'Ainda confunde área da base com área lateral (geometria espacial).',
    'Uma falta em Matemática ainda sem reposição.',
  ],
  habilidades: [
    { disciplina: 'Matemática', habilidade: 'Calcular áreas de figuras planas compostas', status: 'consolidada' },
    { disciplina: 'Matemática', habilidade: 'Calcular volume de prismas e cilindros', status: 'desenvolvendo' },
    { disciplina: 'Biologia', habilidade: 'Identificar ossos e articulações', status: 'consolidada' },
    { disciplina: 'Biologia', habilidade: 'Diferenciar entorse e luxação', status: 'atencao' },
  ],
  dicasEmCasa: [
    'Peça para ele mostrar, com uma caixa de leite, o que é área da base e área lateral.',
    'Reserve 20 minutos na quarta para o Questionário 2 de Biologia.',
    'Combine a reposição de Matemática pelo botão “Solicitar reagendamento”.',
  ],
};

// ---------------- Identificação ----------------
export const sobre = {
  projeto: 'Projeto de Extensão III – Sistemas de Informação',
  aluno: 'Marcos Lucas da Silva Oliveira',
  matricula: '2024095944',
  ies: 'Anhanguera (Ampli)',
  parceira: 'Master Educação LTDA',
  cnpj: '48.055.955/0001-72',
  periodo: '05/11/2026 a 05/12/2026',
};

// ---------------- Participantes (total 12) ----------------
export const participantes = [
  { grupo: 'Alunos', n: 3, nota: 'observados em aula' },
  { grupo: 'Responsáveis', n: 3, nota: 'entrevistados' },
  { grupo: 'Professores', n: 5, nota: 'entrevistados' },
  { grupo: 'Direção', n: 1, nota: 'entrevistada' },
];

// Linha do tempo: etapas na ordem em que aconteceram (05/11 a 05/12/2026).
export const cronograma = [
  { semana: 'Etapa 1', datas: '09/11', etapa: 'Entendimento da dor', atividades: ['09/11 · Reunião com a direção para entender o problema'] },
  { semana: 'Etapa 2', datas: '09/11 a 10/11', etapa: 'Montagem do projeto', atividades: ['Requisitos, modelo de dados e protótipo do painel'] },
  { semana: 'Etapa 3', datas: '10/11', etapa: 'Alinhamento e aplicação', atividades: ['10/11 · Apresentação à direção e pontos de alinhamento', 'Aplicação do software na Master'] },
  { semana: 'Etapa 4', datas: '12/11 a 16/11', etapa: 'Entrevistas e observação', atividades: ['12/11 · Administrativo da Master (direção)', '14/11 · Responsáveis', '14/11 · Alunos (observação das aulas)', '16/11 · Professores'] },
  { semana: 'Etapa 5', datas: '17/11 a 05/12', etapa: 'Dados e decisão', atividades: ['Dados registrados na plataforma', 'Relatório de tomada de decisão'] },
];

// ---------------- Imersão ----------------
export type Grupo = 'familia' | 'professor' | 'direcao';

export interface Entrevistado { id: string; grupo: Grupo; quem: string; papel: string; frase: string; temas: string[] }

// "frase": síntese da fala de cada entrevistado (paráfrase, validada pelo autor do projeto).
// "temas": temas do mapa de afinidade citados por essa pessoa.
export const entrevistados: Entrevistado[] = [
  { id: 'F1', grupo: 'familia', quem: 'Família A', papel: 'Responsável', temas: ['T1'],
    frase: 'Só descubro que meu filho está com dificuldade quando chega a nota da escola.' },
  { id: 'F2', grupo: 'familia', quem: 'Família B', papel: 'Responsável', temas: ['T1', 'T4'],
    frase: 'Não consigo falar com o professor no horário da aula; um resumo curto no WhatsApp já me ajudaria.' },
  { id: 'F3', grupo: 'familia', quem: 'Família C', papel: 'Responsável', temas: ['T1'],
    frase: 'Pago as aulas, mas não sei direito o que foi trabalhado nem se ele está evoluindo.' },
  { id: 'P1', grupo: 'professor', quem: 'Professor(a) 1', papel: 'Professor(a)', temas: ['T2', 'T3'],
    frase: 'Hoje mando áudio para cada família depois da aula, e isso toma muito tempo.' },
  { id: 'P2', grupo: 'professor', quem: 'Professor(a) 2', papel: 'Professor(a)', temas: ['T3'],
    frase: 'Se o registro for rápido, no fim da aula, consigo preencher sempre.' },
  { id: 'P3', grupo: 'professor', quem: 'Professor(a) 3', papel: 'Professor(a)', temas: ['T2'],
    frase: 'Cada professor relata a aula de um jeito, então a família recebe informações diferentes.' },
  { id: 'P4', grupo: 'professor', quem: 'Professor(a) 4', papel: 'Professor(a)', temas: ['T1', 'T2'],
    frase: 'Os pais perguntam a mesma coisa várias vezes porque não têm onde consultar.' },
  { id: 'P5', grupo: 'professor', quem: 'Professor(a) 5', papel: 'Professor(a)', temas: ['T4'],
    frase: 'Pelo WhatsApp os pais respondem rápido; outro aplicativo eles dificilmente abririam.' },
  { id: 'D1', grupo: 'direcao', quem: 'Ester Calazans', papel: 'Direção · CEO da Master Educação', temas: ['T1', 'T2'],
    frase: 'Precisamos de um padrão para mostrar às famílias o que acontece nas aulas, sem sobrecarregar os professores.' },
];

// Roteiro usado em cada grupo de entrevista.
export const roteiros: Record<Grupo, string[]> = {
  familia: ['Como você acompanha hoje as aulas do seu filho?', 'O que gostaria de saber depois de cada aula?', 'Por qual canal prefere receber essas informações?'],
  professor: ['Como você relata hoje a aula para a família?', 'Quanto tempo teria para registrar cada aula?', 'O que a família mais pergunta?'],
  direcao: ['Quais reclamações das famílias chegam à direção?', 'Que dados a Master já tem sobre as aulas?', 'O que tornaria o painel viável para a equipe?'],
};

export const aulasObservadas = [
  { aluno: 'Aluno(a) A', disciplina: 'Matemática', tema: 'Geometria plana',
    informar: 'Conteúdo trabalhado, exercícios em que teve dificuldade e tarefa para casa.' },
  { aluno: 'Aluno(a) B', disciplina: 'Biologia', tema: 'Lesões no esporte',
    informar: 'Tema da aula, participação e como o assunto se liga à rotina do aluno.' },
  { aluno: 'Aluno(a) C', disciplina: 'Matemática', tema: 'Geometria espacial',
    informar: 'Conteúdo trabalhado, ponto de atenção e o que reforçar até a próxima aula.' },
];

// Temas do mapa de afinidade. Quem citou cada tema vem de "entrevistados".
export const temas = [
  { id: 'T1', tema: 'Falta de visibilidade do que é trabalhado em cada aula' },
  { id: 'T2', tema: 'Comunicação com a família informal e sem padrão' },
  { id: 'T3', tema: 'Pouco tempo do professor para relatar a aula' },
  { id: 'T4', tema: 'Preferência por informação curta no WhatsApp' },
];
export const citaram = (id: string) => entrevistados.filter((e) => e.temas.includes(id));

export const swot = {
  forcas: ['Dados de aulas e agenda já existem na plataforma da Master', 'Professores próximos das famílias', 'Canal de WhatsApp já usado'],
  fraquezas: ['Relatos hoje são informais e sem padrão', 'Equipe pequena de desenvolvimento', 'Nenhum histórico estruturado de desempenho'],
  oportunidades: ['Famílias dispostas a acompanhar mais de perto', 'Diferencial frente a concorrentes', 'Alinhamento com a ODS 4.1'],
  ameacas: ['Professores sem tempo para preencher relatórios', 'Baixa adesão a um aplicativo novo', 'Privacidade de dados de menores (LGPD)'],
};

// ---------------- Ideação ----------------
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

// ---------------- Prototipação ----------------
export const telasPrototipo = [
  { id: 'inicio', nome: 'Início', txt: 'Frequência, compreensão média e próximas aulas.' },
  { id: 'resumo', nome: 'Resumo semanal', txt: 'Destaques, pontos de atenção, habilidades e dicas para casa.' },
  { id: 'relatorios', nome: 'Relatórios de aula', txt: 'Conteúdo, compreensão, participação e tarefa de cada aula.' },
  { id: 'agenda', nome: 'Agenda', txt: 'Próximas aulas, histórico e pedido de reagendamento.' },
  { id: 'evolucao', nome: 'Evolução', txt: 'Média mensal por disciplina.' },
  { id: 'avisos', nome: 'Avisos', txt: 'Mensagens do painel e do WhatsApp.' },
];

// Roteiro de teste: tarefas pedidas aos participantes. Resultados só entram quando medidos.
export const roteiroTeste: { tarefa: string; concluiram?: string }[] = [
  { tarefa: 'Descobrir o que foi visto na última aula' },
  { tarefa: 'Encontrar a tarefa de casa da semana' },
  { tarefa: 'Dizer se o aluno melhorou em Matemática' },
  { tarefa: 'Pedir o reagendamento de uma aula' },
];

// Comentários dos professores sobre o formulário de registro da aula.
export const comentariosProfessores = [
  { quem: 'Professor(a) 1', texto: 'O formulário é claro, mas no começo levei um tempo para entender cada campo.' },
  { quem: 'Professor(a) 2', texto: 'As escalas de compreensão e participação ajudam a padronizar o relato.' },
  { quem: 'Professor(a) 3', texto: 'Com a prática deve ficar mais rápido; poderia lembrar a tarefa da aula anterior.' },
  { quem: 'Professor(a) 4', texto: 'Gostei de a família receber o resumo sem eu precisar mandar mensagem para cada uma.' },
];

// Decisões tomadas a partir dos dados (relatório de tomada de decisão).
export const decisoes = [
  { titulo: 'Resumo semanal no WhatsApp como canal principal', base: 'Maior nota na matriz (38/45) e preferência citada nas entrevistas (T4)',
    acao: 'Enviar o resumo toda semana com link para o painel, que guarda os detalhes.' },
  { titulo: 'Relatório de aula padronizado', base: 'Comunicação informal e sem padrão (T2, 4 de 9 entrevistados)',
    acao: 'Todos os professores usam os mesmos campos: conteúdo, compreensão, participação, tarefa e observação.' },
  { titulo: 'Simplificar o formulário do professor', base: 'Tempo medido de cerca de 4 min, acima da meta de 2 min (T3)',
    acao: 'Reduzir e pré-preencher campos para chegar à meta no piloto.' },
  { titulo: 'Conteúdo e tarefa em destaque para a família', base: 'Falta de visibilidade do que é trabalhado na aula (T1, 5 de 9)',
    acao: 'Mostrar primeiro o que foi visto na aula e a tarefa de casa, no painel e no resumo.' },
];

export const metas = [
  { nome: 'Famílias que leem o resumo semanal', meta: '≥ 70%' },
  { nome: 'Aulas com relatório preenchido', meta: '≥ 90%' },
  { nome: 'Tempo do professor para registrar a aula', meta: '≤ 2 min' },
  { nome: 'Famílias que dizem entender a evolução', meta: '≥ 80%' },
];

export const entregas = [
  { nome: 'Diagnóstico', txt: 'Entrevistas, aulas observadas, temas levantados e análise SWOT.' },
  { nome: 'Requisitos', txt: 'Requisitos funcionais e não funcionais priorizados (MoSCoW) e histórias de usuário.' },
  { nome: 'Modelo de dados', txt: 'Entidades e relacionamentos alinhados à plataforma da Master.' },
  { nome: 'Protótipo', txt: 'Painel web navegável e modelo do resumo semanal no WhatsApp.' },
  { nome: 'Relatório de tomada de decisão', txt: 'Decisões tomadas a partir dos dados coletados nas entrevistas e na plataforma.' },
  { nome: 'Plano de implantação', txt: 'Piloto com as famílias, metas de acompanhamento e próximos passos.' },
];

// ---------------- Requisitos ----------------
export const requisitos: Requisito[] = [
  { id: 'RF01', tipo: 'RF', descricao: 'Exibir o relatório de cada aula realizada (conteúdo, compreensão, participação, observação).', prioridade: 'Must', origem: 'F1–F3', tela: 'Relatórios de aula' },
  { id: 'RF02', tipo: 'RF', descricao: 'Professor registra o relatório da aula em formulário curto (no teste, cerca de 4 minutos).', prioridade: 'Must', origem: 'P1–P5', tela: 'App do professor' },
  { id: 'RF03', tipo: 'RF', descricao: 'Gerar resumo semanal automático a partir dos relatórios.', prioridade: 'Must', origem: 'F1–F3, D1', tela: 'Resumo semanal' },
  { id: 'RF04', tipo: 'RF', descricao: 'Enviar o resumo semanal e alertas de falta pelo WhatsApp.', prioridade: 'Must', origem: 'F1–F3', tela: 'Avisos' },
  { id: 'RF05', tipo: 'RF', descricao: 'Mostrar evolução mensal da média por disciplina.', prioridade: 'Should', origem: 'F1–F3, D1', tela: 'Evolução' },
  { id: 'RF06', tipo: 'RF', descricao: 'Listar aulas futuras e permitir pedido de reagendamento.', prioridade: 'Should', origem: 'F1–F3, P1–P5', tela: 'Agenda' },
  { id: 'RF08', tipo: 'RF', descricao: 'Sugerir atividades para a família apoiar em casa.', prioridade: 'Could', origem: 'P1–P5', tela: 'Resumo semanal' },
  { id: 'RNF01', tipo: 'RNF', descricao: 'Funcionar em celular, em telas a partir de 360 px.', prioridade: 'Must', origem: 'F1–F3', tela: 'Todas' },
  { id: 'RNF02', tipo: 'RNF', descricao: 'Acesso apenas do responsável vinculado ao aluno (LGPD).', prioridade: 'Must', origem: 'D1, SWOT', tela: 'Login' },
  { id: 'RNF03', tipo: 'RNF', descricao: 'Linguagem simples, sem jargão pedagógico.', prioridade: 'Must', origem: 'F1–F3', tela: 'Todas' },
  { id: 'RNF04', tipo: 'RNF', descricao: 'Consumir os dados da plataforma de aulas via API, sem cadastro duplicado.', prioridade: 'Should', origem: 'D1, SWOT', tela: 'Integração' },
];

export const historias = [
  'Como responsável, quero ler um resumo da semana no WhatsApp para saber como meu filho foi sem precisar abrir outro app.',
  'Como responsável, quero ver o que foi trabalhado em cada aula para acompanhar o conteúdo e cobrar a tarefa.',
  'Como professor, quero registrar a aula em poucos minutos para não perder tempo entre atendimentos.',
  'Como direção, quero saber quais famílias leem os resumos para medir o engajamento.',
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
