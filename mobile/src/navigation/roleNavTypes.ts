export type AdminStackParamList = {
  AdminInicio: undefined;
  AdminCadastroAluno: undefined;
  AdminCadastroTurma: undefined;
  AdminFinanceiro: undefined;
  AdminFinanceiroPassado: undefined;
  AdminFrequencia: undefined;
  AdminFrequenciaAntiga: undefined;
  AdminMateriais: undefined;
  AdminAvisos: undefined;
  AdminAvisoAula: undefined;
  AdminResumoFinanceiro: undefined;
  AdminRelatorios: undefined;
};

/** Stack por cima das tabs: notificações, mural, plataformas */
export type AlunoRootStackParamList = {
  AlunoMainTabs: undefined;
  AlunoNotificacoes: undefined;
  AlunoMural: undefined;
  AlunoPlataformas: undefined;
};

export type AlunoTabParamList = {
  AlunoTabInicio: undefined;
  AlunoTabAulas: undefined;
  AlunoTabFrequencia: undefined;
  AlunoTabFinanceiro: undefined;
  AlunoTabPerfil: undefined;
};

export type ProfessorTabParamList = {
  ProfessorInicio: undefined;
  ProfessorTurmas: undefined;
  ProfessorAlunos: undefined;
  ProfessorFrequencia: undefined;
  ProfessorMateriais: undefined;
};
