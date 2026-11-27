import {
  addDoc,
  collection,
  deleteDoc,
  getDocs,
  query,
  updateDoc,
  where,
  type DocumentData,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';
import { getJob } from '@/features/jobs/jobService';
import { pushNotification } from '@/features/notifications/notificationService';
import { getProfile } from '@/features/profile/profileService';
import { COLLECTIONS } from '@/lib/collections';
import { db } from '@/lib/firebase';
import type { Application, Candidate } from './types';

function toApplication(snapshot: QueryDocumentSnapshot<DocumentData>): Application {
  const data = snapshot.data();
  return {
    id: snapshot.id,
    userId: data.Id_Usuario ?? '',
    jobId: data.Id_Vaga ?? '',
    dataCandidatura: data.DataCandidatura ?? '',
    status: data.status,
  };
}

async function findApplication(userId: string, jobId: string) {
  const q = query(
    collection(db, COLLECTIONS.applications),
    where('Id_Usuario', '==', userId),
    where('Id_Vaga', '==', jobId),
  );
  const snapshot = await getDocs(q);
  return snapshot.docs[0] ?? null;
}

/** Cria a candidatura; se o usuário já se candidatou a esta vaga, não duplica. */
export async function applyToJob(userId: string, jobId: string): Promise<void> {
  if (await findApplication(userId, jobId)) return;
  await addDoc(collection(db, COLLECTIONS.applications), {
    Id_Usuario: userId,
    Id_Vaga: jobId,
    DataCandidatura: new Date().toISOString(),
  });
}

/** Candidatos de uma vaga, com o nome de cada um (candidatos sem perfil aparecem como indisponíveis). */
export async function listCandidates(jobId: string): Promise<Candidate[]> {
  const q = query(collection(db, COLLECTIONS.applications), where('Id_Vaga', '==', jobId));
  const applications = (await getDocs(q)).docs.map(toApplication);
  return Promise.all(
    applications.map(async (application) => {
      const profile = await getProfile('user', application.userId);
      return { ...application, nome: profile?.nome || 'Nome não disponível' };
    }),
  );
}

/** Marca como aceita e notifica o candidato. */
export async function acceptApplication(userId: string, jobId: string): Promise<void> {
  const snapshot = await findApplication(userId, jobId);
  if (!snapshot) throw new Error('Candidatura não encontrada.');

  const job = await getJob(jobId);
  if (!job?.empresaId) throw new Error('Vaga não encontrada.');
  const company = await getProfile('company', job.empresaId);
  if (!company?.nome) throw new Error('Empresa não encontrada.');

  await updateDoc(snapshot.ref, { status: 'Aceito', dataAceitacao: new Date().toISOString() });
  await pushNotification(userId, {
    mensagem: `Sua candidatura para a vaga "${job.titulo}" foi aceita pela empresa ${company.nome}!`,
    vagaId: jobId,
  });
}

export async function deleteApplication(userId: string, jobId: string): Promise<void> {
  const snapshot = await findApplication(userId, jobId);
  if (!snapshot) throw new Error('Candidatura não encontrada.');
  await deleteDoc(snapshot.ref);
}

export async function saveCurriculumForLater(userId: string, jobId: string): Promise<void> {
  await addDoc(collection(db, COLLECTIONS.savedCurricula), { usuarioId: userId, vagaId: jobId });
}
