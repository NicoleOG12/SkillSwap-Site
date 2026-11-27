import { useNavigate } from 'react-router-dom';
import { paths } from '@/app/paths';
import { Panel } from '@/components/ui/Panel';
import { PageTitle } from '@/components/ui/PageTitle';
import { useToast } from '@/components/ui/Toast';
import { useCurrentUser } from '@/features/auth/AuthContext';
import { getErrorMessage } from '@/utils/errors';
import { JobForm } from '../components/JobForm';
import { createJob } from '../jobService';
import type { JobInput } from '../types';

export function CreateJobPage() {
  const { user } = useCurrentUser();
  const toast = useToast();
  const navigate = useNavigate();

  async function handleSubmit(input: JobInput) {
    try {
      await createJob(user.uid, input);
      toast.success('Vaga criada com sucesso!');
      navigate(paths.company.jobs);
    } catch (error) {
      toast.error(getErrorMessage(error, 'Erro ao criar vaga. Tente novamente.'));
    }
  }

  return (
    <Panel>
      <PageTitle>Criar Vaga</PageTitle>
      <JobForm submitLabel="Enviar Vaga" onSubmit={handleSubmit} />
    </Panel>
  );
}
