import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { auth } from '@/lib/firebase';
import * as authService from './authService';
import type { CompanyRegistration, UserRegistration, UserRole } from './types';

interface AuthState {
  user: User | null;
  role: UserRole | null;
  /** true enquanto a sessão e o papel (usuário/empresa) ainda estão sendo resolvidos */
  loading: boolean;
}

interface AuthApi extends AuthState {
  login: (email: string, password: string) => Promise<UserRole>;
  registerUser: (input: UserRegistration) => Promise<void>;
  registerCompany: (input: CompanyRegistration) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthApi | null>(null);

async function safeFetchRole(uid: string): Promise<UserRole | null> {
  try {
    return await authService.fetchRole(uid);
  } catch (error) {
    console.error('Erro ao verificar tipo de conta:', error);
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, role: null, loading: true });
  // Durante o cadastro o perfil ainda não existe; evita o observer resolver o papel cedo demais.
  const registering = useRef(false);

  useEffect(
    () =>
      onAuthStateChanged(auth, async (user) => {
        if (registering.current) return;
        if (!user) {
          setState({ user: null, role: null, loading: false });
          return;
        }
        setState({ user, role: null, loading: true });
        const role = await safeFetchRole(user.uid);
        setState({ user, role, loading: false });
      }),
    [],
  );

  const login = useCallback(async (email: string, password: string) => {
    const user = await authService.signIn(email, password);
    const role = await authService.fetchRole(user.uid);
    if (!role) {
      await authService.logOut();
      throw new Error('Conta sem perfil de usuário ou empresa.');
    }
    setState({ user, role, loading: false });
    return role;
  }, []);

  const register = useCallback(async (role: UserRole, create: () => Promise<User>) => {
    registering.current = true;
    try {
      const user = await create();
      setState({ user, role, loading: false });
    } finally {
      registering.current = false;
    }
  }, []);

  const api = useMemo<AuthApi>(
    () => ({
      ...state,
      login,
      registerUser: (input) => register('user', () => authService.registerUser(input)),
      registerCompany: (input) => register('company', () => authService.registerCompany(input)),
      logout: authService.logOut,
    }),
    [state, login, register],
  );

  return <AuthContext.Provider value={api}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthApi {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de <AuthProvider>');
  return ctx;
}

/** Retorna o usuário autenticado; só use dentro de rotas protegidas por <RequireRole>. */
export function useCurrentUser(): { user: User; role: UserRole } {
  const { user, role } = useAuth();
  if (!user || !role) throw new Error('useCurrentUser usado fora de uma rota autenticada');
  return { user, role };
}
