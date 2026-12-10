// Dados fictícios para demonstração do protótipo.
import type { Aluno, Aula, EvolucaoMensal, Notificacao, Professor, RelatorioAula } from './types';

export const aluno: Aluno = {
  id: 'a1',
  nome: 'Lucas Andrade',
  serie: '9º ano – Ensino Fundamental',
  escola: 'Colégio Exemplo',
  responsavelId: 'r1',
};

export const professores: Professor[] = [
  { id: 'p1', nome: 'Prof. Carla Mendes', disciplinas: ['Matemática'] },
  { id: 'p2', nome: 'Prof. Rafael Lima', disciplinas: ['Química', 'Física'] },
  { id: 'p3', nome: 'Prof. Ana Souza', disciplinas: ['Português'] },
];

export const aulas: Aula[] = [
  { id: 'au1', alunoId: 'a1', professorId: 'p1', disciplina: 'Matemática', data: '2026-12-01T15:00', duracaoMin: 60, status: 'realizada' },
  { id: 'au2', alunoId: 'a1', professorId: 'p2', disciplina: 'Química', data: '2026-12-02T16:00', duracaoMin: 60, status: 'realizada' },
  { id: 'au3', alunoId: 'a1', professorId: 'p3', disciplina: 'Português', data: '2026-12-03T15:00', duracaoMin: 60, status: 'falta' },
  { id: 'au4', alunoId: 'a1', professorId: 'p1', disciplina: 'Matemática', data: '2026-12-08T15:00', duracaoMin: 60, status: 'realizada' },
  { id: 'au5', alunoId: 'a1', professorId: 'p2', disciplina: 'Física', data: '2026-12-09T16:00', duracaoMin: 60, status: 'realizada' },
  { id: 'au6', alunoId: 'a1', professorId: 'p1', disciplina: 'Matemática', data: '2026-12-15T15:00', duracaoMin: 60, status: 'agendada' },
  { id: 'au7', alunoId: 'a1', professorId: 'p2', disciplina: 'Química', data: '2026-12-16T16:00', duracaoMin: 60, status: 'reagendada' },
  { id: 'au8', alunoId: 'a1', professorId: 'p3', disciplina: 'Português', data: '2026-12-17T15:00', duracaoMin: 60, status: 'agendada' },
];

export const relatorios: RelatorioAula[] = [
  { aulaId: 'au5', conteudo: 'Leis de Newton – exercícios de aplicação', compreensao: 4, participacao: 5, tarefaDeCasa: 'Lista 3, questões 1 a 6', observacao: 'Lucas resolveu sozinho os problemas de força resultante. Precisa revisar decomposição de vetores.' },
  { aulaId: 'au4', conteudo: 'Equações do 2º grau – fórmula de Bhaskara', compreensao: 3, participacao: 4, tarefaDeCasa: 'Página 84, exercícios 10 a 15', observacao: 'Entendeu o método, mas ainda erra sinais no discriminante. Vamos reforçar na próxima aula.' },
  { aulaId: 'au2', conteudo: 'Tabela periódica e distribuição eletrônica', compreensao: 4, participacao: 4, observacao: 'Boa evolução. Já identifica famílias e períodos com segurança.' },
  { aulaId: 'au1', conteudo: 'Produtos notáveis e fatoração', compreensao: 3, participacao: 3, tarefaDeCasa: 'Revisar resumo enviado no WhatsApp', observacao: 'Estava cansado no início; rendeu melhor após os primeiros exercícios.' },
];

export const evolucao: EvolucaoMensal[] = [
  { disciplina: 'Matemática', meses: [{ mes: 'Set', media: 5.5 }, { mes: 'Out', media: 6.2 }, { mes: 'Nov', media: 6.8 }, { mes: 'Dez', media: 7.4 }] },
  { disciplina: 'Química', meses: [{ mes: 'Set', media: 6.0 }, { mes: 'Out', media: 6.5 }, { mes: 'Nov', media: 7.3 }, { mes: 'Dez', media: 7.8 }] },
  { disciplina: 'Português', meses: [{ mes: 'Set', media: 7.0 }, { mes: 'Out', media: 7.1 }, { mes: 'Nov', media: 7.4 }, { mes: 'Dez', media: 7.6 }] },
];

export const notificacoes: Notificacao[] = [
  { id: 'n1', canal: 'whatsapp', titulo: 'Resumo semanal', texto: 'Olá! Nesta semana o Lucas teve 3 aulas (Matemática e Física). Destaque: resolveu sozinho os exercícios de força resultante. 📈', data: '2026-12-09T19:00', lida: false },
  { id: 'n2', canal: 'app', titulo: 'Aula reagendada', texto: 'A aula de Química de 16/12 foi remarcada para 16/12 às 16h a pedido do professor.', data: '2026-12-08T10:12', lida: false },
  { id: 'n3', canal: 'whatsapp', titulo: 'Falta registrada', texto: 'O Lucas não compareceu à aula de Português de 03/12. Deseja remarcar?', data: '2026-12-03T15:20', lida: true },
];
