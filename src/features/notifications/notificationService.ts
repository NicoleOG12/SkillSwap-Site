import {
  arrayUnion,
  doc,
  getDoc,
  onSnapshot,
  setDoc,
  Timestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/collections';
import { db } from '@/lib/firebase';
import type { AppNotification } from './types';

interface StoredNotification {
  mensagem?: string;
  vagaId?: string;
  data?: Timestamp;
  lida?: boolean;
}

function toNotifications(stored: StoredNotification[]): AppNotification[] {
  return stored.map((n, index) => ({
    index,
    mensagem: n.mensagem ?? '',
    vagaId: n.vagaId ?? '',
    data: n.data?.toDate() ?? new Date(0),
    lida: n.lida ?? false,
  }));
}

/** Escuta as notificações do usuário em tempo real (mais recentes primeiro). */
export function subscribeToNotifications(
  userId: string,
  onChange: (notifications: AppNotification[]) => void,
  onError: (error: Error) => void,
): Unsubscribe {
  return onSnapshot(
    doc(db, COLLECTIONS.notifications, userId),
    (snapshot) => {
      const stored: StoredNotification[] = snapshot.exists() ? snapshot.data().notificacoes ?? [] : [];
      onChange(toNotifications(stored).sort((a, b) => b.index - a.index));
    },
    onError,
  );
}

/** Adiciona uma notificação ao documento do usuário (cria o documento se necessário). */
export function pushNotification(
  userId: string,
  notification: { mensagem: string; vagaId: string },
): Promise<void> {
  return setDoc(
    doc(db, COLLECTIONS.notifications, userId),
    {
      notificacoes: arrayUnion({ ...notification, data: Timestamp.now(), lida: false }),
    },
    { merge: true },
  );
}

export async function markAsRead(userId: string, index: number): Promise<void> {
  const ref = doc(db, COLLECTIONS.notifications, userId);
  const snapshot = await getDoc(ref);
  if (!snapshot.exists()) return;
  const stored: StoredNotification[] = snapshot.data().notificacoes ?? [];
  if (!stored[index]) return;
  stored[index] = { ...stored[index], lida: true };
  await setDoc(ref, { notificacoes: stored }, { merge: true });
}
