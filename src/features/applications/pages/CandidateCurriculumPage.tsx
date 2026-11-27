import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { paths } from '@/app/paths';
import { Button } from '@/components/ui/Button';
import { Panel } from '@/components/ui/Panel';
import { PageTitle } from '@/components/ui/PageTitle';
import { StateMessage } from '@/components/ui/StateMessage';
import { useToast } from '@/components/ui/Toast';
import { CurriculumView } from '@/features/curriculum/components/CurriculumView';
import { getCurriculum } from '@/features/curriculum/curriculumService';
import { useAsync } from '@/hooks/useAsync';
import { getErrorMessage } from '@/utils/errors';
import {
  acceptApplication,
  deleteApplication,
  saveCurriculumForLater,
} from '../applicationService';
import styles from './CandidatePages.module.css';

type Action = 'accept' | 'save' | 'delete';

export function CandidateCurriculumPage() {
  const { jobId = '', userId = '' } = useParams();
  const toast = useToast();
  const navigate = useNavigate();
  const { data: curriculum, loading, error } = useAsync(() => getCurriculum(userId), [userId]);
  const [busy, setBusy] = useState<Action | null>(null);

  async function run(action: Action, task: () => Promise<void>, success: string, after?: () => void) {
    setBusy(action);
    try {
      await task();
      toast.success(success);
      after?.();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Não foi possível concluir a ação. Tente novamente.'));
    } finally {
      setBusy(null);
    }
  }

  return (
    <Panel>
      <PageTitle>{curriculum?.nome || 'Currículo do Candidato'}</PageTitle>
      {loading && <StateMessage kind="loading" />}
      {error && <StateMessage kind="error">Erro ao carregar o currículo. Tente novamente.</StateMessage>}
      {!loading && !error && !curriculum && <StateMessage>Currículo não encontrado.</StateMessage>}
      {curriculum && (
        <>
          <CurriculumView curriculum={curriculum} />
          <div className={styles.actions}>
            <Button
              disabled={busy !== null}
              onClick={() =>
                run('accept', () => acceptApplication(userId, jobId), 'Currículo aceito com sucesso!')
              }
            >
              Aceitar Currículo
            </Button>
            <Button
              variant="secondary"
              disabled={busy !== null}
              onClick={() =>
                run('save', () => saveCurriculumForLater(userId, jobId), 'Currículo guardado com sucesso!')
              }
            >
              Guardar Currículo
            </Button>
            <Button
              variant="danger"
              disabled={busy !== null}
              onClick={() => {
                if (!window.confirm('Excluir esta candidatura?')) return;
                void run(
                  'delete',
                  () => deleteApplication(userId, jobId),
                  'Currículo excluído com sucesso!',
                  () => navigate(paths.company.candidates(jobId)),
                );
              }}
            >
              Excluir Currículo
            </Button>
          </div>
        </>
      )}
    </Panel>
  );
}
