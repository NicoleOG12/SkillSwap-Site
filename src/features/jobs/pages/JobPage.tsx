import { useNavigate, useParams } from 'react-router-dom';
import { paths } from '@/app/paths';
import { Button } from '@/components/ui/Button';
import { Panel } from '@/components/ui/Panel';
import { StateMessage } from '@/components/ui/StateMessage';
import { useAsync } from '@/hooks/useAsync';
import { JobDetails } from '../components/JobDetails';
import { getJob } from '../jobService';

export function JobPage() {
  const { jobId = '' } = useParams();
  const navigate = useNavigate();
  const { data: job, loading, error } = useAsync(() => getJob(jobId), [jobId]);

  return (
    <Panel>
      {loading && <StateMessage kind="loading" />}
      {error && <StateMessage kind="error">Erro ao carregar a vaga.</StateMessage>}
      {!loading && !error && !job && <StateMessage>Vaga não encontrada.</StateMessage>}
      {job && (
        <JobDetails
          job={job}
          actions={
            <Button onClick={() => navigate(paths.user.apply(job.id))}>Candidatar-me</Button>
          }
        />
      )}
    </Panel>
  );
}
