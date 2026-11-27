import { useNavigate, useParams } from 'react-router-dom';
import { paths } from '@/app/paths';
import { Panel } from '@/components/ui/Panel';
import { PageTitle } from '@/components/ui/PageTitle';
import { StateMessage } from '@/components/ui/StateMessage';
import { useToast } from '@/components/ui/Toast';
import { useAsync } from '@/hooks/useAsync';
import { getErrorMessage } from '@/utils/errors';
import { JobForm } from '../components/JobForm';
import { getJob, updateJob } from '../jobService';
import type { JobInput } from '../types';

export function EditJobPage() {
  const { jobId = '' } = useParams();
  const toast = useToast();
  const navigate = useNavigate();
  const { data: job, loading, error } = useAsync(() => getJob(jobId), [jobId]);

  async function handleSubmit(input: JobInput) {
    try {
      await updateJob(jobId, input);
      toast.success('Vaga atualizada com sucesso!');
      navigate(paths.company.job(jobId));
    } catch (err) {
      toast.error(getErrorMessage(err, 'Erro ao atualizar a vaga.'));
    }
  }

  return (
    <Panel>
      <PageTitle>{job ? `Editar Vaga: ${job.titulo}` : 'Editar Vaga'}</PageTitle>
      {loading && <StateMessage kind="loading" />}
      {error && <StateMessage kind="error">Erro ao carregar a vaga.</StateMessage>}
      {!loading && !error && !job && <StateMessage>Vaga não encontrada.</StateMessage>}
      {job && <JobForm initial={job} submitLabel="Atualizar Vaga" onSubmit={handleSubmit} />}
    </Panel>
  );
}
