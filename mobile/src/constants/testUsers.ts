import type { UserRole } from '../types/auth';

type CredencialBase = { email: string; password: string; nome: string };

/** Contas de aluno (mesmo papel `aluno`, dados distintos para demo). */
export const ALUNO_ACCOUNTS: (CredencialBase & {
  matricula: string;
  /** `full` = redação + exatas; `exatas` = só exatas */
  perfil: 'full' | 'exatas';
})[] = [
  {
    email: 'aluno@teste.com',
    password: 'redacao1000',
    nome: 'Maria Eduarda',
    matricula: 'MAT-2026-084291',
    perfil: 'full',
  },
  {
    email: 'aluno.exatas@teste.com',
    password: 'redacao1000',
    nome: 'João Carlos',
    matricula: 'MAT-2026-000412',
    perfil: 'exatas',
  },
];

/** Credenciais apenas para desenvolvimento / demonstração */
export const TEST_USERS: Record<UserRole, CredencialBase> = {
  professor: {
    email: 'professor@teste.com',
    password: 'redacao1000',
    nome: 'Prof. Ana Silva',
  },
  aluno: {
    email: ALUNO_ACCOUNTS[0].email,
    password: ALUNO_ACCOUNTS[0].password,
    nome: ALUNO_ACCOUNTS[0].nome,
  },
  admin: {
    email: 'admin@teste.com',
    password: 'redacao1000',
    nome: 'Admin Redação',
  },
};
