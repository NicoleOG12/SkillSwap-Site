import { useNavigate } from 'react-router-dom';
import { paths } from '@/app/paths';
import { Panel } from '@/components/ui/Panel';
import { PageTitle } from '@/components/ui/PageTitle';
import { StateMessage } from '@/components/ui/StateMessage';
import { useToast } from '@/components/ui/Toast';
import { useCurrentUser } from '@/features/auth/AuthContext';
import { useAsync } from '@/hooks/useAsync';
import { getErrorMessage } from '@/utils/errors';
import { CurriculumForm } from '../components/CurriculumForm';
import { getCurriculum, saveCurriculum } from '../curriculumService';
import type { CurriculumInput } from '../types';

export function EditCurriculumPage() {
  const { user } = useCurrentUser();
  const toast = useToast();
  const navigate = useNavigate();
  const { data: curriculum, loading, error } = useAsync(() => getCurriculum(user.uid), [user.uid]);

  async function handleSubmit(input: CurriculumInput) {
    try {
      await saveCurriculum(user.uid, input);
      toast.success('Currículo salvo com sucesso!');
      navigate(paths.user.profile);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Erro ao salvar o currículo. Tente novamente.'));
    }
  }

  return (
    <Panel>
      <PageTitle>Currículo</PageTitle>
      {loading && <StateMessage kind="loading" />}
      {error && <StateMessage kind="error">Erro ao carregar o currículo.</StateMessage>}
      {!loading && !error && (
        <CurriculumForm initial={curriculum} submitLabel="Salvar" onSubmit={handleSubmit} />
      )}
    </Panel>
  );
}
