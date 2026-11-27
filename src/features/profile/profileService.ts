import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import type { UserRole } from '@/features/auth/types';
import { COLLECTIONS } from '@/lib/collections';
import { db, storage } from '@/lib/firebase';
import type { Profile, ProfileInput } from './types';

const COLLECTION_BY_ROLE = {
  user: COLLECTIONS.users,
  company: COLLECTIONS.companies,
} as const;

/** Cada papel guarda a imagem em um campo diferente (legado do banco). */
const PHOTO_FIELD = { user: 'foto', company: 'logo' } as const;

/** Retorna null quando o perfil não existe. */
export async function getProfile(role: UserRole, id: string): Promise<Profile | null> {
  const snapshot = await getDoc(doc(db, COLLECTION_BY_ROLE[role], id));
  if (!snapshot.exists()) return null;
  const data = snapshot.data();
  return {
    id,
    role,
    nome: data.nome ?? '',
    email: data.email ?? '',
    areaAtuacao: data.areaAtuacao ?? '',
    localizacao: data.localizacao ?? '',
    photoUrl: data[PHOTO_FIELD[role]] ?? '',
  };
}

export async function updateProfile(
  role: UserRole,
  id: string,
  input: ProfileInput,
  photo?: File | null,
): Promise<void> {
  const data: Record<string, string> = { ...input };
  if (photo) {
    const storageRef = ref(storage, `perfil/${id}/foto`);
    await uploadBytes(storageRef, photo);
    data[PHOTO_FIELD[role]] = await getDownloadURL(storageRef);
  }
  await updateDoc(doc(db, COLLECTION_BY_ROLE[role], id), data);
}
