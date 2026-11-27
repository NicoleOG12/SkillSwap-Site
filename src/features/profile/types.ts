import type { UserRole } from '@/features/auth/types';

export interface ProfileInput {
  nome: string;
  email: string;
  areaAtuacao: string;
  localizacao: string;
}

export interface Profile extends ProfileInput {
  id: string;
  role: UserRole;
  /** URL da foto (usuário) ou logo (empresa); vazio = usar imagem padrão */
  photoUrl: string;
}
