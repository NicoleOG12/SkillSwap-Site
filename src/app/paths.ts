import type { UserRole } from '@/features/auth/types';

/**
 * Única fonte de verdade das rotas.
 * Funções com parâmetro usam o padrão `:param` quando chamadas sem argumento
 * (definição de rota) e o valor real quando chamadas com argumento (links).
 */
export const paths = {
  root: '/',
  login: '/login',
  register: '/cadastro',
  resetPassword: '/recuperar-acesso',
  user: {
    feed: '/vagas',
    job: (id = ':jobId') => `/vagas/${id}`,
    apply: (id = ':jobId') => `/vagas/${id}/candidatar`,
    curriculum: '/curriculo',
    search: '/pesquisa',
    notifications: '/notificacoes',
    profile: '/perfil',
    editProfile: '/perfil/editar',
  },
  company: {
    candidateFeed: '/empresa/curriculos',
    jobs: '/empresa/vagas',
    newJob: '/empresa/vagas/nova',
    job: (id = ':jobId') => `/empresa/vagas/${id}`,
    editJob: (id = ':jobId') => `/empresa/vagas/${id}/editar`,
    candidates: (id = ':jobId') => `/empresa/vagas/${id}/candidatos`,
    candidate: (jobId = ':jobId', userId = ':userId') =>
      `/empresa/vagas/${jobId}/candidatos/${userId}`,
    profile: '/empresa/perfil',
    editProfile: '/empresa/perfil/editar',
  },
} as const;

export function homePath(role: UserRole): string {
  return role === 'company' ? paths.company.candidateFeed : paths.user.feed;
}

export function profilePath(role: UserRole): string {
  return role === 'company' ? paths.company.profile : paths.user.profile;
}

export function editProfilePath(role: UserRole): string {
  return role === 'company' ? paths.company.editProfile : paths.user.editProfile;
}
