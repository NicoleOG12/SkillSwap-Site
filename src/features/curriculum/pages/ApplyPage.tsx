import { useNavigate, useParams } from 'react-router-dom';
import { paths } from '@/app/paths';
import { Panel } from '@/components/ui/Panel';
import { PageTitle } from '@/components/ui/PageTitle';
import { StateMessage } from '@/components/ui/StateMessage';
import { useToast } from '@/components/ui/Toast';
import { applyToJob } from '@/features/applications/applicationService';
import { useCurrentUser } from '@/features/auth/AuthContext';
import { useAsync } from '@/hooks/useAsync';
import { getErrorMessage } from '@/utils/errors';
import { CurriculumForm } from '../components/CurriculumForm';
import { getCurriculum, saveCurriculum } from '../curriculumService';
import type { CurriculumInput } from '../types';

/** Salva/atualiza o currículo e registra a candidatura à vaga. */
export function ApplyPage() {
  const { jobId = '' } = useParams();
  const { user } = useCurrentUser();
  const toast = useToast();
  const navigate = useNavigate();
  const { data: curriculum, loading, error } = useAsync(() => getCurriculum(user.uid), [user.uid]);

  async function handleSubmit(input: CurriculumInput) {
    try {
      await saveCurriculum(user.uid, input);
      await applyToJob(user.uid, jobId);
      toast.success('Candidatura enviada com sucesso!');
      navigate(paths.user.feed);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Erro ao enviar os dados. Tente novamente.'));
    }
  }

  return (
    <Panel>
      <PageTitle>Currículo</PageTitle>
      {loading && <StateMessage kind="loading" />}
      {error && <StateMessage kind="error">Erro ao carregar o currículo.</StateMessage>}
      {!loading && !error && (
        <CurriculumForm initial={curriculum} submitLabel="Confirmar candidatura" onSubmit={handleSubmit} />
      )}
    </Panel>
  );
}
