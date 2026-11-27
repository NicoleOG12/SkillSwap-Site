import { Navigate, Outlet } from 'react-router-dom';
import { homePath, paths } from '@/app/paths';
import { StateMessage } from '@/components/ui/StateMessage';
import { useAuth } from './AuthContext';
import type { UserRole } from './types';

/** Só renderiza as rotas filhas se houver sessão e o papel for o esperado. */
export function RequireRole({ role }: { role: UserRole }) {
  const auth = useAuth();
  if (auth.loading) return <StateMessage kind="loading" />;
  if (!auth.user || !auth.role) return <Navigate to={paths.login} replace />;
  if (auth.role !== role) return <Navigate to={homePath(auth.role)} replace />;
  return <Outlet />;
}

/** Telas públicas (login/cadastro): quem já está logado vai direto para a home do seu papel. */
export function PublicOnly() {
  const auth = useAuth();
  if (auth.loading) return <StateMessage kind="loading" />;
  if (auth.user && auth.role) return <Navigate to={homePath(auth.role)} replace />;
  return <Outlet />;
}
