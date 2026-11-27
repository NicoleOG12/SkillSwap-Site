import { useEffect, useState } from 'react';
import { Panel } from '@/components/ui/Panel';
import { PageTitle } from '@/components/ui/PageTitle';
import { StateMessage } from '@/components/ui/StateMessage';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { useCurrentUser } from '@/features/auth/AuthContext';
import { formatDateTime } from '@/utils/format';
import { getErrorMessage } from '@/utils/errors';
import { markAsRead, subscribeToNotifications } from '../notificationService';
import type { AppNotification } from '../types';
import styles from './NotificationsPage.module.css';

export function NotificationsPage() {
  const { user } = useCurrentUser();
  const toast = useToast();
  const [notifications, setNotifications] = useState<AppNotification[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(
    () =>
      subscribeToNotifications(
        user.uid,
        (list) => {
          setFailed(false);
          setNotifications(list);
        },
        (error) => {
          console.error(error);
          setFailed(true);
        },
      ),
    [user.uid],
  );

  async function handleMarkAsRead(index: number) {
    try {
      await markAsRead(user.uid, index);
    } catch (error) {
      toast.error(getErrorMessage(error, 'Erro ao marcar notificação como lida.'));
    }
  }

  return (
    <Panel>
      <PageTitle>Notificações</PageTitle>
      {failed && <StateMessage kind="error">Erro ao carregar as notificações.</StateMessage>}
      {!failed && !notifications && <StateMessage kind="loading" />}
      {notifications && notifications.length === 0 && (
        <StateMessage>Nenhuma notificação encontrada.</StateMessage>
      )}
      {notifications && notifications.length > 0 && (
        <ul className={styles.list}>
          {notifications.map((n) => (
            <li key={n.index} className={`${styles.card} ${n.lida ? styles.read : styles.unread}`}>
              <p className={styles.message}>{n.mensagem}</p>
              <small className={styles.date}>{formatDateTime(n.data)}</small>
              {!n.lida && (
                <Button variant="secondary" onClick={() => handleMarkAsRead(n.index)}>
                  Marcar como lida
                </Button>
              )}
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
