import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/collections';
import { auth, db } from '@/lib/firebase';
import type { CompanyRegistration, UserRegistration, UserRole } from './types';

/** Descobre se o uid pertence a um usuário ou a uma empresa (null = sem perfil). */
export async function fetchRole(uid: string): Promise<UserRole | null> {
  if ((await getDoc(doc(db, COLLECTIONS.users, uid))).exists()) return 'user';
  if ((await getDoc(doc(db, COLLECTIONS.companies, uid))).exists()) return 'company';
  return null;
}

export async function signIn(email: string, password: string): Promise<User> {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  return user;
}

export function logOut(): Promise<void> {
  return signOut(auth);
}

export function requestPasswordReset(email: string): Promise<void> {
  return sendPasswordResetEmail(auth, email);
}

/** Cria a conta no Auth e o documento de perfil; desfaz a conta se o perfil falhar. */
async function createAccount(
  email: string,
  password: string,
  collection: string,
  profile: Record<string, string>,
): Promise<User> {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  try {
    await setDoc(doc(db, collection, user.uid), { ...profile, email });
  } catch (error) {
    await user.delete().catch(() => undefined);
    throw error;
  }
  return user;
}

export function registerUser(input: UserRegistration): Promise<User> {
  return createAccount(input.email, input.password, COLLECTIONS.users, {
    cpf: input.cpf,
    data_nascimento: input.dataNascimento,
    nome: input.nome,
    telefone: input.telefone,
  });
}

export function registerCompany(input: CompanyRegistration): Promise<User> {
  return createAccount(input.email, input.password, COLLECTIONS.companies, {
    cnpj: input.cnpj,
    data_fundacao: input.dataFundacao,
    nome: input.nome,
    telefone: input.telefone,
  });
}
