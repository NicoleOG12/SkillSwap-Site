import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { paths } from '@/app/paths';
import { Button } from '@/components/ui/Button';
import { Panel } from '@/components/ui/Panel';
import { StateMessage } from '@/components/ui/StateMessage';
import { useToast } from '@/components/ui/Toast';
import { useAsync } from '@/hooks/useAsync';
import { getErrorMessage } from '@/utils/errors';
import { JobDetails } from '../components/JobDetails';
import { deleteJob, getJob } from '../jobService';

export function CompanyJobPage() {
  const { jobId = '' } = useParams();
  const toast = useToast();
  const navigate = useNavigate();
  const { data: job, loading, error } = useAsync(() => getJob(jobId), [jobId]);
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!window.confirm('Tem certeza que deseja excluir esta vaga?')) return;
    setDeleting(true);
    try {
      await deleteJob(jobId);
      toast.success('Vaga excluída com sucesso!');
      navigate(paths.company.jobs);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Erro ao excluir a vaga.'));
      setDeleting(false);
    }
  }

  return (
    <Panel>
      {loading && <StateMessage kind="loading" />}
      {error && <StateMessage kind="error">Erro ao carregar a vaga.</StateMessage>}
      {!loading && !error && !job && <StateMessage>Vaga não encontrada.</StateMessage>}
      {job && (
        <JobDetails
          job={job}
          actions={
            <>
              <Button onClick={() => navigate(paths.company.editJob(job.id))}>Editar</Button>
              <Button variant="danger" onClick={handleDelete} disabled={deleting}>
                {deleting ? 'Excluindo...' : 'Excluir'}
              </Button>
            </>
          }
        />
      )}
    </Panel>
  );
}
