/**
 * Dados de demonstração do professor logado.
 * `turmasVinculadas`: apenas estas turmas aparecem em Frequência, Alunos agregados e Materiais.
 */
export const professorPerfilDemo = {
  especialidade: 'Redação ENEM · Dissertação',
  turmasVinculadas: ['RED-M-2026-A'] as const,
};

export type ProfessorTurmaDetalhe = {
  id: string;
  codigo: string;
  nome: string;
  turno: string;
  alunos: number;
  sala: string;
  curso: string;
  horarioPadrao: string;
  proximaAula: { titulo: string; data: string; hora: string; presencial: boolean };
  presencaMediaPct: number;
  aulasRealizadas: number;
  pendentesCorrecao: number;
};

export const professorTurmasDetalhe: ProfessorTurmaDetalhe[] = [
  {
    id: '1',
    codigo: 'RED-M-2026-A',
    nome: 'Redação — Manhã Intensivo B',
    turno: 'Manhã · Segunda, Quarta e Sexta',
    alunos: 24,
    sala: 'Sala 04 — Prédio Central',
    curso: 'Medicina Intensivo',
    horarioPadrao: '10:00 – 12:00',
    proximaAula: {
      titulo: 'Coesão e coerência referencial',
      data: '14/04/2026',
      hora: '10:00',
      presencial: true,
    },
    presencaMediaPct: 92,
    aulasRealizadas: 36,
    pendentesCorrecao: 8,
  },
];

export type ProfessorAlunoRow = {
  id: string;
  nome: string;
  matricula: string;
  turma: string;
  telefone: string;
  email: string;
};

export const professorAlunos: ProfessorAlunoRow[] = [
  {
    id: '1',
    nome: 'Maria Eduarda',
    matricula: 'MAT-2026-084291',
    turma: 'RED-M-2026-A',
    telefone: '(11) 98765-4321',
    email: 'aluno@teste.com',
  },
  {
    id: '2',
    nome: 'Maria Santos',
    matricula: 'MAT-2026-091102',
    turma: 'RED-M-2026-A',
    telefone: '(11) 97654-3210',
    email: 'maria@exemplo.com',
  },
  {
    id: '3',
    nome: 'Lucas Ferreira',
    matricula: 'MAT-2026-088877',
    turma: 'RED-M-2026-A',
    telefone: '(21) 99888-7766',
    email: 'lucas@exemplo.com',
  },
  {
    id: '4',
    nome: 'Ana Beatriz Costa',
    matricula: 'MAT-2026-090001',
    turma: 'RED-M-2026-A',
    telefone: '(85) 91234-5678',
    email: 'ana.costa@exemplo.com',
  },
];

/** Sessões de chamada apenas das turmas vinculadas (demo). */
export type ProfessorFreqSessao = {
  id: string;
  turma: string;
  data: string;
  aulaTitulo: string;
  presentes: number;
  total: number;
  justificadas: number;
};

export const professorFrequencia: ProfessorFreqSessao[] = [
  {
    id: '1',
    turma: 'RED-M-2026-A',
    data: '10/04/2026',
    aulaTitulo: 'Aula 36 · Estrutura argumentativa',
    presentes: 22,
    total: 24,
    justificadas: 1,
  },
  {
    id: '2',
    turma: 'RED-M-2026-A',
    data: '08/04/2026',
    aulaTitulo: 'Aula 35 · Repertório',
    presentes: 23,
    total: 24,
    justificadas: 0,
  },
  {
    id: '3',
    turma: 'RED-M-2026-A',
    data: '05/04/2026',
    aulaTitulo: 'Aula 34 · Citações',
    presentes: 21,
    total: 24,
    justificadas: 2,
  },
];

export type ProfessorMaterialRow = {
  id: string;
  titulo: string;
  turma: string;
  enviadoEm: string;
  tamanho: string;
};

export const professorMateriaisInicial: ProfessorMaterialRow[] = [
  {
    id: '1',
    titulo: 'Guia ENEM — Dissertação (2026)',
    turma: 'RED-M-2026-A',
    enviadoEm: '08/04/2026',
    tamanho: '2,4 MB',
  },
  {
    id: '2',
    titulo: 'Lista — conectivos e operadores argumentativos',
    turma: 'RED-M-2026-A',
    enviadoEm: '05/04/2026',
    tamanho: '890 KB',
  },
];

export function getProfessorTurmasVinculadas(): string[] {
  return [...professorPerfilDemo.turmasVinculadas];
}

export function filtrarAlunosProfessor(): ProfessorAlunoRow[] {
  const codigos = new Set(getProfessorTurmasVinculadas());
  return professorAlunos.filter((a) => codigos.has(a.turma));
}

export function filtrarFrequenciaProfessor(): ProfessorFreqSessao[] {
  const codigos = new Set(getProfessorTurmasVinculadas());
  return professorFrequencia.filter((f) => codigos.has(f.turma));
}

export function filtrarTurmasProfessor(): ProfessorTurmaDetalhe[] {
  const codigos = new Set(getProfessorTurmasVinculadas());
  return professorTurmasDetalhe.filter((t) => codigos.has(t.codigo));
}
