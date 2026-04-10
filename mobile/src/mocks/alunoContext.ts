import { ALUNO_ACCOUNTS } from '../constants/testUsers';
import {
  alunoComunicado,
  alunoFinanceAssinaturas,
  alunoFinanceResumo,
  alunoFinanceTimeline,
  alunoFreqDetalhe,
  alunoFreqHistorico,
  alunoGaleriaDestaques,
  alunoHeroAula,
  alunoMinhaRedacao,
  alunoMateriais,
  alunoResumo,
  alunoTurma,
} from './alunoMock';

/** Estados de aula presencial no fluxo do aluno (demo). */
export type AulaAlunoStatus =
  | 'agendada'
  | 'remarcada'
  | 'assistida'
  | 'perdida'
  | 'cancelada';

export type AulaAlunoItem = {
  id: string;
  mes: string;
  dia: string;
  dataLabel: string;
  dataISO: string;
  status: AulaAlunoStatus;
  hora: string;
  turmaTag: string;
  titulo: string;
  professor: string;
  sala: string;
  cursoNome: string;
};

export type CursoMatriculadoCtx = {
  id: string;
  titulo: string;
  slug: 'redacao' | 'exatas';
  desc: string;
  matriculaData: string;
  ativo: boolean;
  icon: 'create-outline' | 'calculator-outline';
  senhaPlataforma: string;
  planoLabel: string;
  planoTipo: string;
};

export type AlunoStudentContext = {
  emailKey: string;
  perfil: 'full' | 'exatas';
  matricula: string;
  matriculadoRedacao: boolean;
  cursos: CursoMatriculadoCtx[];
  turma: typeof alunoTurma;
  resumoFinanceiroLinha: { ref: string; valor: string; proximoVencimento: string; pixCopiaCola: string };
  financeAssinaturas: (typeof alunoFinanceAssinaturas)[number][];
  financeResumo: typeof alunoFinanceResumo;
  financeTimeline: typeof alunoFinanceTimeline;
  proximaAula: {
    titulo: string;
    quando: string;
    sala: string;
    professor: string;
    turma: string;
    dataLabel: string;
    horario: string;
  };
  heroAula: typeof alunoHeroAula;
  aulasLista: AulaAlunoItem[];
  proximas3Aulas: AulaAlunoItem[];
  materiais: { id: string; titulo: string; turma: string; atualizado: string; arquivo: string }[];
  freqGlobal: typeof alunoFreqDetalhe;
  freqPorCurso: { curso: string; percent: number }[];
  freqReposicoes: { id: string; titulo: string; data: string; curso: string }[];
  freqHistorico: {
    id: string;
    titulo: string;
    data: string;
    status: 'presente' | 'ausente' | 'justificada';
  }[];
  redacoesEntregues: number;
  minhaRedacao: typeof alunoMinhaRedacao | null;
  comunicadoImportante: string;
  galeria: typeof alunoGaleriaDestaques;
  metaPresencaPct: number;
  evolucaoSemanas: { sem: string; val: number; dest: boolean }[];
};

const CURSO_REDACAO: CursoMatriculadoCtx = {
  id: '1',
  titulo: 'Redação Nota Mil',
  slug: 'redacao',
  desc: 'Trilha completa para a nota 1000 com correções e plantões ao vivo.',
  matriculaData: '12/03/2025',
  ativo: true,
  icon: 'create-outline',
  senhaPlataforma: 'Redas2026!',
  planoLabel: 'Premium Plus',
  planoTipo: 'Mensal',
};

const CURSO_EXATAS: CursoMatriculadoCtx = {
  id: '2',
  titulo: 'Exatas Premium',
  slug: 'exatas',
  desc: 'Matemática e física com foco em resolução rápida de questões.',
  matriculaData: '01/02/2025',
  ativo: true,
  icon: 'calculator-outline',
  senhaPlataforma: 'Exatas#26',
  planoLabel: 'Anual',
  planoTipo: 'Parcelado',
};

/** Aulas demo presenciais (máx. contexto de 4 vagas visíveis). */
const AULAS_FULL: AulaAlunoItem[] = [
  {
    id: 'a1',
    mes: 'ABR',
    dia: '12',
    dataLabel: '12 de Abril de 2026',
    dataISO: '2026-04-12',
    status: 'agendada',
    hora: '19:30',
    turmaTag: 'Intensivo B',
    titulo: 'Estrutura Dissertativa Argumentativa',
    professor: 'Prof. Ricardo Almeida',
    sala: 'Sala 04 — Prédio Central',
    cursoNome: 'Redação Nota Mil',
  },
  {
    id: 'a2',
    mes: 'ABR',
    dia: '15',
    dataLabel: '15 de Abril de 2026',
    dataISO: '2026-04-15',
    status: 'remarcada',
    hora: '14:00',
    turmaTag: 'Turma Delta',
    titulo: 'Coesão e Coerência',
    professor: 'Profª. Marina Silva',
    sala: 'Sala 12',
    cursoNome: 'Redação Nota Mil',
  },
  {
    id: 'a3',
    mes: 'ABR',
    dia: '08',
    dataLabel: '08 de Abril de 2026',
    dataISO: '2026-04-08',
    status: 'assistida',
    hora: '10:00',
    turmaTag: 'Exatas A',
    titulo: 'Funções e Gráficos',
    professor: 'Prof. Lucas Mendes',
    sala: 'Lab 2',
    cursoNome: 'Exatas Premium',
  },
  {
    id: 'a4',
    mes: 'MAR',
    dia: '28',
    dataLabel: '28 de Março de 2026',
    dataISO: '2026-03-28',
    status: 'perdida',
    hora: '09:00',
    turmaTag: 'Intensivo B',
    titulo: 'Repertório Sociocultural',
    professor: 'Profª. Marina Silva',
    sala: 'Sala 08',
    cursoNome: 'Redação Nota Mil',
  },
];

const AULAS_SO_EXATAS: AulaAlunoItem[] = [
  {
    id: 'e1',
    mes: 'ABR',
    dia: '14',
    dataLabel: '14 de Abril de 2026',
    dataISO: '2026-04-14',
    status: 'agendada',
    hora: '16:00',
    turmaTag: 'Exatas A',
    titulo: 'Cinemática — MRU',
    professor: 'Prof. Lucas Mendes',
    sala: 'Lab 1',
    cursoNome: 'Exatas Premium',
  },
  {
    id: 'e2',
    mes: 'ABR',
    dia: '18',
    dataLabel: '18 de Abril de 2026',
    dataISO: '2026-04-18',
    status: 'agendada',
    hora: '10:00',
    turmaTag: 'Exatas A',
    titulo: 'Termodinâmica básica',
    professor: 'Profª. Carla Nunes',
    sala: 'Sala 03',
    cursoNome: 'Exatas Premium',
  },
];

const REPOSICOES_FULL = [
  {
    id: 'r1',
    titulo: 'Reposição: Introdução à Dissertação',
    data: '20 de Abril, 14:00',
    curso: 'Redação Nota Mil',
  },
  {
    id: 'r2',
    titulo: 'Reposição: Cinemática (lista 3)',
    data: '22 de Abril, 16:00',
    curso: 'Exatas Premium',
  },
];

const REPOSICOES_EXATAS = [
  {
    id: 'r1',
    titulo: 'Reposição: Vetores e operações',
    data: '25 de Abril, 09:00',
    curso: 'Exatas Premium',
  },
];

const HIST_EXTRA = [
  {
    id: 'h5',
    titulo: 'Reposição: Planejamento de redação',
    data: '05 de Abril, 2026',
    status: 'presente' as const,
  },
];

function nextThreeUpcoming(aulas: AulaAlunoItem[]): AulaAlunoItem[] {
  const up = aulas.filter((a) => a.status === 'agendada' || a.status === 'remarcada');
  return [...up]
    .sort((a, b) => a.dataISO.localeCompare(b.dataISO))
    .slice(0, 3);
}

function firstHeroFrom(aulas: AulaAlunoItem[], heroFallback: typeof alunoHeroAula) {
  const up = nextThreeUpcoming(aulas)[0];
  if (!up) {
    return {
      ...heroFallback,
      titulo: 'Nenhuma aula presencial agendada',
      data: '—',
      horario: '—',
      professor: '—',
      turma: '—',
    };
  }
  return {
    badge: 'PRÓXIMA AULA (PRESENCIAL)',
    titulo: up.titulo,
    data: up.dataLabel.split(' de ').slice(0, 2).join(' de '),
    horario: `${up.hora} · ${up.sala}`,
    professor: up.professor,
    turma: up.turmaTag,
  };
}

export function getAlunoStudentContext(email: string | undefined | null): AlunoStudentContext {
  const key = (email ?? '').toLowerCase();
  const acc = ALUNO_ACCOUNTS.find((a) => a.email.toLowerCase() === key);
  const perfil = acc?.perfil ?? 'full';
  const matricula = acc?.matricula ?? 'MAT-DEMO-000000';

  const matriculadoRedacao = perfil === 'full';
  const cursos = perfil === 'full' ? [CURSO_REDACAO, CURSO_EXATAS] : [CURSO_EXATAS];

  const aulasLista = perfil === 'full' ? AULAS_FULL : AULAS_SO_EXATAS;
  const proximas3Aulas = nextThreeUpcoming(aulasLista);
  const heroAula = firstHeroFrom(aulasLista, alunoHeroAula);

  const next = proximas3Aulas[0];
  const proximaAula = {
    titulo: next?.titulo ?? 'Sem aulas agendadas',
    quando: next ? `${next.dia}/${next.mes}/2026 · ${next.hora}` : '—',
    sala: next?.sala ?? '—',
    professor: next?.professor ?? '—',
    turma: next?.turmaTag ?? alunoTurma.nome,
    dataLabel: next?.dataLabel ?? '—',
    horario: next?.hora ?? '—',
  };

  const financeAssinaturas = alunoFinanceAssinaturas.filter((s) => {
    if (perfil === 'exatas') return s.plano !== 'REDAÇÃO NOTA MIL';
    return true;
  });

  const resumoFinanceiroLinha = {
    ref: financeAssinaturas[0]?.badge === 'PREMIUM PLUS' ? 'Mensalidade Redação' : 'Mensalidade',
    valor: financeAssinaturas[0]?.valor ?? '—',
    proximoVencimento: financeAssinaturas[0]?.proximo ?? '—',
    pixCopiaCola: alunoResumo.financeiro.pixCopiaCola,
  };

  const freqPorCurso =
    perfil === 'full'
      ? [
          { curso: 'Redação Nota Mil', percent: 92 },
          { curso: 'Exatas Premium', percent: 88 },
        ]
      : [{ curso: 'Exatas Premium', percent: 91 }];

  const freqReposicoes = perfil === 'full' ? REPOSICOES_FULL : REPOSICOES_EXATAS;

  const freqHistorico = [...alunoFreqHistorico, ...(perfil === 'full' ? HIST_EXTRA : [])];

  return {
    emailKey: key,
    perfil,
    matricula,
    matriculadoRedacao,
    cursos,
    turma: alunoTurma,
    resumoFinanceiroLinha,
    financeAssinaturas,
    financeResumo: alunoFinanceResumo,
    financeTimeline: alunoFinanceTimeline.filter((t) => {
      if (perfil === 'exatas') return !t.titulo.toLowerCase().includes('redação');
      return true;
    }),
    proximaAula,
    heroAula,
    aulasLista,
    proximas3Aulas,
    materiais: alunoMateriais.map((m, i) => ({
      ...m,
      arquivo: i === 0 ? 'guia-enem-dissertacao.pdf' : 'modelo-planejamento.pdf',
    })),
    freqGlobal: alunoFreqDetalhe,
    freqPorCurso,
    freqReposicoes,
    freqHistorico,
    redacoesEntregues: matriculadoRedacao ? 14 : 0,
    minhaRedacao: matriculadoRedacao ? alunoMinhaRedacao : null,
    comunicadoImportante: alunoComunicado.texto,
    galeria: alunoGaleriaDestaques,
    metaPresencaPct: alunoResumo.metaPresenca,
    evolucaoSemanas: matriculadoRedacao
      ? [
          { sem: 'S1', val: 880, dest: false },
          { sem: 'S2', val: 920, dest: false },
          { sem: 'S3', val: 900, dest: false },
          { sem: 'S4', val: 940, dest: false },
          { sem: 'S5', val: 980, dest: true },
        ]
      : [],
  };
}
