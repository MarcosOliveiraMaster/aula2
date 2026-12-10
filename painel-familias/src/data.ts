// Dados FICTÍCIOS para demonstrar as telas do painel.
// As disciplinas (Matemática e Biologia) são as mesmas das aulas observadas no projeto.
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
  { id: 'p2', nome: 'Prof. Rafael Lima', disciplinas: ['Biologia'] },
];

export const aulas: Aula[] = [
  { id: 'au1', alunoId: 'a1', professorId: 'p1', disciplina: 'Matemática', data: '2026-12-01T15:00', duracaoMin: 60, status: 'realizada' },
  { id: 'au2', alunoId: 'a1', professorId: 'p2', disciplina: 'Biologia', data: '2026-12-02T16:00', duracaoMin: 60, status: 'realizada' },
  { id: 'au3', alunoId: 'a1', professorId: 'p1', disciplina: 'Matemática', data: '2026-12-03T15:00', duracaoMin: 60, status: 'falta' },
  { id: 'au4', alunoId: 'a1', professorId: 'p1', disciplina: 'Matemática', data: '2026-12-08T15:00', duracaoMin: 60, status: 'realizada' },
  { id: 'au5', alunoId: 'a1', professorId: 'p2', disciplina: 'Biologia', data: '2026-12-09T16:00', duracaoMin: 60, status: 'realizada' },
  { id: 'au6', alunoId: 'a1', professorId: 'p1', disciplina: 'Matemática', data: '2026-12-15T15:00', duracaoMin: 60, status: 'agendada' },
  { id: 'au7', alunoId: 'a1', professorId: 'p2', disciplina: 'Biologia', data: '2026-12-16T16:00', duracaoMin: 60, status: 'reagendada' },
  { id: 'au8', alunoId: 'a1', professorId: 'p1', disciplina: 'Matemática', data: '2026-12-17T15:00', duracaoMin: 60, status: 'agendada' },
];

export const relatorios: RelatorioAula[] = [
  { aulaId: 'au5', conteudo: 'Sistema muscular e lesões comuns no esporte', compreensao: 4, participacao: 5, tarefaDeCasa: 'Questionário 2, questões 1 a 6', observacao: 'Lucas relacionou bem os tipos de lesão com os esportes que pratica. Precisa revisar a diferença entre entorse e luxação.' },
  { aulaId: 'au4', conteudo: 'Geometria espacial – volume de prismas e cilindros', compreensao: 3, participacao: 4, tarefaDeCasa: 'Página 84, exercícios 10 a 15', observacao: 'Entendeu as fórmulas, mas ainda confunde área da base com área lateral. Vamos reforçar na próxima aula.' },
  { aulaId: 'au2', conteudo: 'Ossos e articulações', compreensao: 4, participacao: 4, observacao: 'Boa evolução. Já identifica os principais tipos de articulação com segurança.' },
  { aulaId: 'au1', conteudo: 'Geometria plana – áreas de figuras compostas', compreensao: 3, participacao: 3, tarefaDeCasa: 'Revisar resumo enviado no WhatsApp', observacao: 'Estava cansado no início; rendeu melhor após os primeiros exercícios.' },
];

export const evolucao: EvolucaoMensal[] = [
  { disciplina: 'Matemática', meses: [{ mes: 'Set', media: 5.5 }, { mes: 'Out', media: 6.2 }, { mes: 'Nov', media: 6.8 }, { mes: 'Dez', media: 7.4 }] },
  { disciplina: 'Biologia', meses: [{ mes: 'Set', media: 6.0 }, { mes: 'Out', media: 6.5 }, { mes: 'Nov', media: 7.3 }, { mes: 'Dez', media: 7.8 }] },
];

export const notificacoes: Notificacao[] = [
  { id: 'n1', canal: 'whatsapp', titulo: 'Resumo semanal', texto: 'Olá! Nesta semana o Lucas teve 2 aulas (Matemática e Biologia). Destaque: relacionou os tipos de lesão aos esportes que pratica. 📈', data: '2026-12-09T19:00', lida: false },
  { id: 'n2', canal: 'app', titulo: 'Aula reagendada', texto: 'A aula de Biologia de 16/12 foi remarcada para as 16h a pedido do professor.', data: '2026-12-08T10:12', lida: false },
  { id: 'n3', canal: 'whatsapp', titulo: 'Falta registrada', texto: 'O Lucas não compareceu à aula de Matemática de 03/12. Deseja remarcar?', data: '2026-12-03T15:20', lida: true },
];
