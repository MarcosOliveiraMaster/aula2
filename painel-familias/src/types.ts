// Modelos de dados do Painel da Família.
// Seguem as mesmas entidades da plataforma Master (aluno, professor, aula),
// para que o painel consuma os dados existentes via API, sem retrabalho.

export type Disciplina = 'Matemática' | 'Português' | 'Química' | 'Física' | 'Inglês';

export interface Aluno {
  id: string;
  nome: string;
  serie: string;
  escola: string;
  responsavelId: string;
}

export interface Professor {
  id: string;
  nome: string;
  disciplinas: Disciplina[];
}

export type StatusAula = 'realizada' | 'agendada' | 'reagendada' | 'falta';

export interface Aula {
  id: string;
  alunoId: string;
  professorId: string;
  disciplina: Disciplina;
  data: string; // ISO
  duracaoMin: number;
  status: StatusAula;
}

export type NivelCompreensao = 1 | 2 | 3 | 4 | 5;

export interface RelatorioAula {
  aulaId: string;
  conteudo: string;
  compreensao: NivelCompreensao;
  participacao: NivelCompreensao;
  tarefaDeCasa?: string;
  observacao: string;
}

export interface EvolucaoMensal {
  disciplina: Disciplina;
  meses: { mes: string; media: number }[];
}

export interface Notificacao {
  id: string;
  canal: 'whatsapp' | 'app';
  titulo: string;
  texto: string;
  data: string;
  lida: boolean;
}

// ---- Resumo semanal (formato escolhido na ideação) ----
export type StatusHabilidade = 'consolidada' | 'desenvolvendo' | 'atencao';

export interface HabilidadeFoco {
  disciplina: Disciplina;
  habilidade: string;
  status: StatusHabilidade;
}

export interface ResumoSemanal {
  semana: string;
  aulasPrevistas: number;
  aulasRealizadas: number;
  destaques: string[];
  pontosDeAtencao: string[];
  habilidades: HabilidadeFoco[];
  dicasEmCasa: string[];
}

// ---- Artefatos do projeto (Design Thinking + SI) ----
export interface Entrevista {
  id: string;
  perfil: 'familia' | 'professor';
  quem: string;
  contexto: string;
  citacao: string;
  dores: string[];
}

export interface Formato {
  nome: string;
  ideias: string[];
  notas: Record<'alcance' | 'esforcoProfessor' | 'riqueza' | 'custo', number>;
}

export interface TarefaTeste {
  tarefa: string;
  r1: number; // % de sucesso na rodada 1
  r2: number; // % de sucesso na rodada 2
  tempoSeg: number; // tempo médio na rodada 2
}

export interface Requisito {
  id: string;
  tipo: 'RF' | 'RNF';
  descricao: string;
  prioridade: 'Must' | 'Should' | 'Could';
  origem: string;
  tela: string;
}

export interface Entidade {
  nome: string;
  campos: string[];
}
