export const alunoResumo = {
  presencaPercentual: 94,
  metaPresenca: 85,
  proximaAula: {
    titulo: 'Argumentação Crítica: A Estrutura do D1 e D2',
    quando: 'Hoje, 19:30',
    sala: 'Sala Virtual 15',
    professor: 'Prof. Ricardo Almeida',
    turma: 'Medicina Intensivo B',
  },
  financeiro: {
    ref: 'Mensalidade Nov',
    valor: 'R$ 180,00',
    pixCopiaCola: '00020126580001440000000000000000000000000000',
  },
};

export const alunoHeroAula = {
  badge: 'PRÓXIMA AULA',
  titulo: 'Estrutura Dissertativa Argumentativa: O Guia Definitivo',
  data: 'Hoje, 14 de Outubro',
  horario: '19:30 - 21:00',
  professor: 'Prof. Ricardo Almeida',
  turma: 'TURMA Medicina Intensivo B',
};

export type AulaStatus = 'liberada' | 'agendada' | 'remarcada' | 'cancelada';

export const alunoAulasLista: {
  id: string;
  mes: string;
  dia: string;
  status: AulaStatus;
  hora: string;
  turmaTag: string;
  titulo: string;
  professor: string;
}[] = [
  {
    id: '1',
    mes: 'OUT',
    dia: '16',
    status: 'liberada',
    hora: '14:00',
    turmaTag: 'Turma Delta',
    titulo: 'Coesão e Coerência: Mecanismos Linguísticos',
    professor: 'Profª. Marina Silva',
  },
  {
    id: '2',
    mes: 'OUT',
    dia: '18',
    status: 'agendada',
    hora: '10:00',
    turmaTag: 'Turma Delta',
    titulo: 'Repertório Sociocultural',
    professor: 'Prof. Ricardo Almeida',
  },
  {
    id: '3',
    mes: 'OUT',
    dia: '20',
    status: 'remarcada',
    hora: '16:00',
    turmaTag: 'Intensivo B',
    titulo: 'Introdução à Dissertação',
    professor: 'Profª. Marina Silva',
  },
  {
    id: '4',
    mes: 'OUT',
    dia: '22',
    status: 'cancelada',
    hora: '09:00',
    turmaTag: 'Turma Delta',
    titulo: 'Simulado interno',
    professor: '—',
  },
];

export const alunoMinhaRedacao = {
  ultimaNota: 960,
  tema: 'Desafios da Educação Inclusiva',
};

export const alunoComunicado = {
  texto:
    'Novas datas do simulado nacional de redação já estão no mural. Confira o calendário atualizado.',
};

export const alunoFrequencia = [
  { mes: 'Março', presentes: 18, faltas: 2 },
  { mes: 'Abril', presentes: 6, faltas: 0 },
];

export const alunoFreqDetalhe = {
  percent: 88,
  meta: 75,
  presente: 32,
  ausente: 4,
  justificadas: 2,
  atrasos: 1,
};

export const alunoFreqHistorico: {
  id: string;
  titulo: string;
  data: string;
  status: 'presente' | 'ausente' | 'justificada';
}[] = [
  { id: '1', titulo: 'Aula 36: Estrutura Argumentativa', data: '14 de Outubro, 2025', status: 'presente' },
  { id: '2', titulo: 'Aula 35: Repertório', data: '10 de Outubro, 2025', status: 'presente' },
  { id: '3', titulo: 'Aula 34: Citações', data: '07 de Outubro, 2025', status: 'ausente' },
  { id: '4', titulo: 'Aula 33: Planejamento', data: '03 de Outubro, 2025', status: 'justificada' },
];

export const alunoTurma = {
  nome: 'Medicina Intensivo - T24',
  codigo: 'RED-M-2026-A',
  professor: 'Prof. Ana Silva',
  alunos: 24,
  curso: 'Formação Premium 1000',
  mediaAtual: 940.5,
};

export const alunoProximasAulas = [
  {
    id: '1',
    disciplina: 'Argumentação Crítica',
    data: 'Hoje',
    hora: '19:30',
    sala: 'Sala Virtual 15',
  },
  { id: '2', disciplina: 'Literatura', data: '15/04/2026', hora: '10:00', sala: 'Sala 3' },
];

export const alunoMateriais = [
  { id: '1', titulo: 'Guia ENEM — Dissertação', turma: 'RED-M-2026-A', atualizado: '08/04/2026' },
  { id: '2', titulo: 'Modelo de planejamento', turma: 'RED-M-2026-A', atualizado: '01/04/2026' },
];

export const alunoFinanceAssinaturas = [
  {
    id: '1',
    plano: 'REDAÇÃO NOTA MIL',
    badge: 'PREMIUM PLUS',
    valor: 'R$ 149,90',
    proximo: '15 de Outubro',
    ativo: true,
  },
  {
    id: '2',
    plano: 'Módulo Extras',
    badge: 'ADD-ON',
    valor: 'R$ 89,90',
    proximo: '02 de Novembro',
    ativo: false,
  },
];

export const alunoFinanceResumo = { pagos: 14, pendentes: 2, atrasados: 0 };

export const alunoFinanceTimeline: {
  id: string;
  titulo: string;
  sub: string;
  valor: string;
  status: 'PAGO' | 'PENDENTE';
  tipo: 'pago' | 'pendente';
}[] = [
  {
    id: '1',
    titulo: 'Redação Nota Mil - Set...',
    sub: 'Pago em 14 Set 2025',
    valor: 'R$ 149,90',
    status: 'PAGO',
    tipo: 'pago',
  },
  {
    id: '2',
    titulo: 'Material didático',
    sub: 'Vence em 20 Out 2025',
    valor: 'R$ 45,00',
    status: 'PENDENTE',
    tipo: 'pendente',
  },
  {
    id: '3',
    titulo: 'Redação Nota Mil - Ago...',
    sub: 'Pago em 12 Ago 2025',
    valor: 'R$ 149,90',
    status: 'PAGO',
    tipo: 'pago',
  },
];

export const alunoFinanceiro = [
  { id: '1', descricao: 'Mensalidade Nov', valor: 'R$ 180,00', status: 'Pendente' as const },
  { id: '2', descricao: 'Mensalidade Out', valor: 'R$ 180,00', status: 'Pago' as const },
];

export const alunoAcessos = [
  { id: '1', titulo: 'Portal do aluno', subtitulo: 'Notas e frequência' },
  { id: '2', titulo: 'Biblioteca digital', subtitulo: 'Leituras recomendadas' },
  { id: '3', titulo: 'Suporte', subtitulo: 'Fale conosco' },
];

export const alunoPlataformas = [
  {
    id: '1',
    titulo: 'Google Classroom',
    link: 'classroom.google.com',
    email: 'aluno@redacaonotamil.com.br',
    senha: '••••••••',
    gerenciado: true,
    icon: 'school' as const,
  },
  {
    id: '2',
    titulo: 'Plataforma de Simulados',
    link: 'simulados.redacaonotamil.com',
    email: 'aluno@redacaonotamil.com.br',
    senha: '••••••••',
    gerenciado: false,
    icon: 'laptop-outline' as const,
  },
  {
    id: '3',
    titulo: 'Biblioteca Digital',
    link: 'biblioteca.redacaonotamil.com',
    email: 'aluno@redacaonotamil.com.br',
    senha: '••••••••',
    gerenciado: false,
    icon: 'library-outline' as const,
  },
];

export const alunoNotificacoes: {
  id: string;
  categoria: string;
  tempo: string;
  titulo: string;
  corpo: string;
  tipo: 'redacao' | 'aula' | 'freq' | 'fin' | 'comunicado';
  nota?: string;
}[] = [
  {
    id: '1',
    categoria: 'REDAÇÃO',
    tempo: '15 min atrás',
    titulo: 'Correção Disponível!',
    corpo:
      "Sua redação sobre 'O Papel da Tecnologia na Educação' foi corrigida. Veja seus pontos de melhoria.",
    tipo: 'redacao',
    nota: '960',
  },
  {
    id: '2',
    categoria: 'AULAS',
    tempo: '1h atrás',
    titulo: 'Nova Aula Ao Vivo',
    corpo:
      "Prepare seu material! A aula de 'Estruturas Argumentativas' começa em 15 minutos.",
    tipo: 'aula',
  },
  {
    id: '3',
    categoria: 'FREQUÊNCIA',
    tempo: 'Ontem',
    titulo: 'Presença Confirmada',
    corpo:
      'Sua presença foi registrada na oficina de Repertório Sociocultural do dia 24/05.',
    tipo: 'freq',
  },
  {
    id: '4',
    categoria: 'FINANCEIRO',
    tempo: '2 dias atrás',
    titulo: 'Mensalidade Recebida',
    corpo:
      'O pagamento referente à parcela de Junho foi processado com sucesso. Obrigado!',
    tipo: 'fin',
  },
  {
    id: '5',
    categoria: 'AULAS',
    tempo: '3 h atrás',
    titulo: 'Novo material no drive',
    corpo: 'O professor publicou a correção coletiva da última prova na pasta da turma.',
    tipo: 'aula',
  },
  {
    id: '6',
    categoria: 'REDAÇÃO',
    tempo: 'Ontem',
    titulo: 'Prazo do tema semanal',
    corpo: 'Envie até domingo 23h59 o texto sobre “Mobilidade urbana”.',
    tipo: 'redacao',
  },
  {
    id: '7',
    categoria: 'COMUNICADOS',
    tempo: '4 dias atrás',
    titulo: 'Recesso escolar',
    corpo: 'Não haverá aulas presenciais na semana do dia 21/04. Consulte o mural.',
    tipo: 'comunicado',
  },
];

export const alunoMuralItens: {
  id: string;
  tipo: 'urgente' | 'live' | 'padrao' | 'comunicado';
  titulo: string;
  texto?: string;
  tempo?: string;
  cta?: string;
}[] = [
  {
    id: '1',
    tipo: 'urgente',
    titulo: 'Simulado Nacional — novas datas',
    texto: 'As inscrições para o simulado nacional foram prorrogadas. Confira o edital atualizado.',
    tempo: 'Postado há 2 horas',
    cta: 'Ver Detalhes',
  },
  {
    id: '2',
    tipo: 'live',
    titulo: 'Masterclass ao Vivo',
    texto: 'Tema: Dissertação no ENEM · Profª. Marina Silva',
    cta: 'Amanhã, 19:30 · PLATAFORMA ZOOM',
  },
  {
    id: '3',
    tipo: 'padrao',
    titulo: 'Atualização do Guia de Repertório',
    texto: 'Novo PDF disponível com autores contemporâneos sugeridos para 2026.',
    cta: 'BAIXAR MATERIAL',
  },
  {
    id: '4',
    tipo: 'padrao',
    titulo: 'Manutenção programada do portal',
    texto: 'No domingo, das 2h às 5h, o app pode ficar instável. Agende seus envios com antecedência.',
    tempo: 'Institucional',
    cta: 'VER CRONOGRAMA',
  },
  {
    id: '5',
    tipo: 'padrao',
    titulo: 'Ranking interno — trimestre',
    texto: 'Confira sua posição entre os alunos do intensivo. Top 10 ganha mentoria extra.',
    cta: 'VER RANKING',
  },
  {
    id: '6',
    tipo: 'comunicado',
    titulo: 'Dica da semana',
    texto: '“Cada parágrafo deve responder implicitamente à tese.” — Mentoria Nota Mil.',
    cta: 'DICA DA SEMANA',
  },
];

export const alunoGaleriaDestaques = [
  {
    id: '1',
    titulo: 'Análise Linguística: Coesão e Coerência',
    subtitulo: 'Destaque da semana',
    tone: '#5C1A2E',
  },
  {
    id: '2',
    titulo: 'Como citar filósofos modernos no ENEM',
    subtitulo: 'Dica premium',
    tone: '#2E1A5C',
  },
  {
    id: '3',
    titulo: 'Novo Curso: repertório sociocultural 2024',
    subtitulo: 'Lançamento',
    tone: '#1A3D5C',
  },
];

export const alunoCursosMatriculados = [
  {
    id: '1',
    titulo: 'Redação Nota Mil',
    desc: 'Trilha completa para a nota 1000 com correções e plantões ao vivo.',
    matricula: '12/03/2025',
    ativo: true,
    icon: 'create-outline' as const,
  },
  {
    id: '2',
    titulo: 'Exatas Premium',
    desc: 'Matemática e física com foco em resolução rápida de questões.',
    matricula: '01/02/2025',
    ativo: true,
    icon: 'calculator-outline' as const,
  },
];
