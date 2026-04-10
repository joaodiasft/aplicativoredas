import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { ALUNO_ACCOUNTS, TEST_USERS } from '../constants/testUsers';
import type { SessionUser, UserRole } from '../types/auth';

type AuthContextValue = {
  user: SessionUser | null;
  signIn: (role: UserRole, email: string, password: string) => boolean;
  signOut: () => void;
  updateNome: (nome: string) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);

  const signIn = useCallback((role: UserRole, email: string, password: string) => {
    const trimmedEmail = email.trim().toLowerCase();
    if (role === 'aluno') {
      const hit = ALUNO_ACCOUNTS.find(
        (a) =>
          a.email.toLowerCase() === trimmedEmail && a.password === password
      );
      if (hit) {
        setUser({
          role: 'aluno',
          email: hit.email,
          nome: hit.nome,
          matricula: hit.matricula,
        });
        return true;
      }
      return false;
    }
    const creds = TEST_USERS[role];
    if (trimmedEmail === creds.email.toLowerCase() && password === creds.password) {
      setUser({ role, email: creds.email, nome: creds.nome });
      return true;
    }
    return false;
  }, []);

  const signOut = useCallback(() => setUser(null), []);

  const updateNome = useCallback((nome: string) => {
    setUser((u) => (u ? { ...u, nome: nome.trim() || u.nome } : u));
  }, []);

  const value = useMemo(
    () => ({ user, signIn, signOut, updateNome }),
    [user, signIn, signOut, updateNome]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return ctx;
}
