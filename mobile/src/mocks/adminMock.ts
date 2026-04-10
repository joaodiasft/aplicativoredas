/** Dashboard administrativo */
export const adminDashboardResumo = {
  alunosAtivos: 148,
  turmasAtivas: 12,
  pendenciasFinanceiras: 7,
  avisosAtivos: 3,
  materiaisMes: 24,
  frequenciaMediaTurmas: 91,
  receitaMes: 'R$ 42.180,00',
  inadimplenciaPct: 4.2,
  novosAlunosMes: 9,
  aulasHoje: 6,
};

export type AdminTurma = {
  id: string;
  codigo: string;
  nome: string;
  nomenclatura: string;
  vagas: number;
  horario: string;
  professores: string[];
};

export const adminTurmasLista: AdminTurma[] = [
  {
    id: '1',
    codigo: 'RED-M-2026-A',
    nome: 'Redação Manhã Intensivo',
    nomenclatura: 'RED-MAN-INT-A',
    vagas: 24,
    horario: 'Seg/Qua/Sex · 10h–12h',
    professores: ['Prof. Ana Silva', 'Prof. Ricardo Almeida'],
  },
  {
    id: '2',
    codigo: 'RED-N-2026-B',
    nome: 'Redação Noite Delta',
    nomenclatura: 'RED-NOI-DEL-B',
    vagas: 18,
    horario: 'Ter/Qui · 19h–21h',
    professores: ['Profª. Marina Silva'],
  },
  {
    id: '3',
    codigo: 'INT-2026-C',
    nome: 'Integrado Medicina',
    nomenclatura: 'INT-MED-C',
    vagas: 30,
    horario: 'Seg a Sex · 14h–16h',
    professores: ['Prof. Lucas Mendes', 'Profª. Carla Nunes', 'Prof. João Prates'],
  },
];

/** Próximos códigos automáticos (demo — em produção viria do backend) */
let seqMatricula = 124;
let seqTurma = 13;

export function previewProximaMatricula(): string {
  return `R${String(seqMatricula + 1).padStart(4, '0')}`;
}

export function gerarMatriculaAluno(): string {
  seqMatricula += 1;
  return `R${String(seqMatricula).padStart(4, '0')}`;
}

export function previewProximoCodigoTurma(): string {
  const y = new Date().getFullYear();
  return `TR-${y}-${String(seqTurma + 1).padStart(3, '0')}`;
}

export function gerarCodigoTurma(): string {
  const y = new Date().getFullYear();
  seqTurma += 1;
  return `TR-${y}-${String(seqTurma).padStart(3, '0')}`;
}

export const adminTurmasPicker = adminTurmasLista.map(
  (t) => `${t.codigo} — ${t.nome}`
);

export function turmaLabel(t: AdminTurma) {
  return `${t.codigo} — ${t.nome}`;
}

export type AdminAlunoFinanceiro = {
  mensalidadePadrao: string;
  taxaMatricula: string;
  temTaxaMatricula: boolean;
};

export type AdminAlunoLista = {
  id: string;
  matricula: string;
  nome: string;
  email: string;
  telefone: string;
  turmas: string[];
  fin: AdminAlunoFinanceiro;
};

export const adminAlunosLista: AdminAlunoLista[] = [
  {
    id: '1',
    matricula: 'R0124',
    nome: 'Maria Eduarda',
    email: 'aluno@teste.com',
    telefone: '(11) 98765-4321',
    turmas: ['RED-M-2026-A'],
    fin: { mensalidadePadrao: '180,00', taxaMatricula: '350,00', temTaxaMatricula: true },
  },
  {
    id: '2',
    matricula: 'R0088',
    nome: 'Pedro Lima',
    email: 'pedro@exemplo.com',
    telefone: '(21) 91234-5678',
    turmas: ['RED-N-2026-B'],
    fin: { mensalidadePadrao: '165,00', taxaMatricula: '0', temTaxaMatricula: false },
  },
  {
    id: '3',
    matricula: 'R0101',
    nome: 'Ana Costa',
    email: 'ana@exemplo.com',
    telefone: '(85) 99876-5432',
    turmas: ['RED-M-2026-A', 'INT-2026-C'],
    fin: { mensalidadePadrao: '290,00', taxaMatricula: '500,00', temTaxaMatricula: true },
  },
];

/** Aulas agendadas por turma (para vínculo de material / aviso de aula) */
export const adminAulasPorTurma: Record<string, { id: string; data: string; titulo: string }[]> = {
  'RED-M-2026-A': [
    { id: 'a1', data: '14/04/2026', titulo: 'Coesão e coerência' },
    { id: 'a2', data: '16/04/2026', titulo: 'Repertório sociocultural' },
    { id: 'a3', data: '18/04/2026', titulo: 'Citações e normas ABNT' },
  ],
  'RED-N-2026-B': [
    { id: 'b1', data: '15/04/2026', titulo: 'Introdução à dissertação' },
    { id: 'b2', data: '17/04/2026', titulo: 'Planejamento do texto' },
  ],
  'INT-2026-C': [
    { id: 'c1', data: '12/04/2026', titulo: 'Simulado integrado' },
  ],
};

export function alunosPorTurmaCodigo(codigoTurma: string) {
  return adminAlunosLista.filter((a) => a.turmas.includes(codigoTurma));
}

/** Resumo financeiro por turma (análise) */
export const adminResumoFinanceiroTurmas = [
  { codigo: 'RED-M-2026-A', curso: 'Redação Nota Mil', recebido: 'R$ 18.420,00', pendente: 'R$ 1.080,00', alunos: 24 },
  { codigo: 'RED-N-2026-B', curso: 'Redação Nota Mil', recebido: 'R$ 12.870,00', pendente: 'R$ 540,00', alunos: 18 },
  { codigo: 'INT-2026-C', curso: 'Integrado', recebido: 'R$ 24.500,00', pendente: 'R$ 2.100,00', alunos: 30 },
];

/** Próximo vencimento padrão: dia 10 do mês seguinte à data de pagamento */
export function calcularProximoVencimentoPadrao(dataPagamentoDDMMYYYY: string): string {
  const partes = dataPagamentoDDMMYYYY.split(/[\/\-]/).map(Number);
  if (partes.length < 3 || partes.some((n) => Number.isNaN(n))) return '—';
  const [d, m, y] = partes;
  const base = new Date(y, m - 1, d);
  if (Number.isNaN(base.getTime())) return '—';
  const prox = new Date(base.getFullYear(), base.getMonth() + 1, 10);
  const dd = String(prox.getDate()).padStart(2, '0');
  const mm = String(prox.getMonth() + 1).padStart(2, '0');
  const yy = prox.getFullYear();
  return `${dd}/${mm}/${yy}`;
}
