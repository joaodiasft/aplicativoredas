export type UserRole = 'professor' | 'aluno' | 'admin';

export type SessionUser = {
  role: UserRole;
  email: string;
  nome: string;
  /** Número de matrícula exibido no app (demo por utilizador). */
  matricula?: string;
};
