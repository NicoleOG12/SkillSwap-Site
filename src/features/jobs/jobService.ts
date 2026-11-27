import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
  type DocumentData,
} from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/collections';
import { db } from '@/lib/firebase';
import type { Job, JobInput } from './types';

function asStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : [];
}

function toJob(id: string, data: DocumentData): Job {
  return {
    id,
    titulo: data.Titulo ?? '',
    area: data.Area ?? '',
    descricao: data.Descricao ?? '',
    localizacao: data.Localizacao ?? '',
    salario: data.Salario ?? '',
    formaTrabalho: data.Forma_Trabalho ?? '',
    beneficios: asStringArray(data.Beneficios),
    exigencias: asStringArray(data.Exigencias),
    empresaId: data.EmpresaID ?? '',
    dataPublicacao: data.Data_Publicacao ?? '',
  };
}

function toFirestore(input: JobInput) {
  return {
    Titulo: input.titulo,
    Area: input.area,
    Descricao: input.descricao,
    Localizacao: input.localizacao,
    Salario: input.salario,
    Forma_Trabalho: input.formaTrabalho,
    Beneficios: input.beneficios,
    Exigencias: input.exigencias,
  };
}

export async function listJobs(): Promise<Job[]> {
  const snapshot = await getDocs(collection(db, COLLECTIONS.jobs));
  return snapshot.docs.map((d) => toJob(d.id, d.data()));
}

export async function listJobsByCompany(companyId: string): Promise<Job[]> {
  const q = query(collection(db, COLLECTIONS.jobs), where('EmpresaID', '==', companyId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => toJob(d.id, d.data()));
}

/** Retorna null quando a vaga não existe. */
export async function getJob(id: string): Promise<Job | null> {
  const snapshot = await getDoc(doc(db, COLLECTIONS.jobs, id));
  return snapshot.exists() ? toJob(snapshot.id, snapshot.data()) : null;
}

export async function createJob(companyId: string, input: JobInput): Promise<void> {
  await addDoc(collection(db, COLLECTIONS.jobs), {
    ...toFirestore(input),
    EmpresaID: companyId,
    Data_Publicacao: new Date().toISOString(),
  });
}

export function updateJob(id: string, input: JobInput): Promise<void> {
  return updateDoc(doc(db, COLLECTIONS.jobs, id), toFirestore(input));
}

export function deleteJob(id: string): Promise<void> {
  return deleteDoc(doc(db, COLLECTIONS.jobs, id));
}
