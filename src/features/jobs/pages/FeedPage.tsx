import { Panel } from '@/components/ui/Panel';
import { PageTitle } from '@/components/ui/PageTitle';
import { StateMessage } from '@/components/ui/StateMessage';
import { useAsync } from '@/hooks/useAsync';
import { JobCard } from '../components/JobCard';
import { listJobs } from '../jobService';
import styles from './UserJobPages.module.css';

export function FeedPage() {
  const { data: jobs, loading, error } = useAsync(listJobs, []);

  return (
    <Panel>
      <PageTitle>Feed de Vagas</PageTitle>
      {loading && <StateMessage kind="loading" />}
      {error && <StateMessage kind="error">Erro ao carregar vagas. Tente novamente mais tarde.</StateMessage>}
      {jobs && jobs.length === 0 && <StateMessage>Nenhuma vaga encontrada.</StateMessage>}
      {jobs && jobs.length > 0 && (
        <div className={styles.grid}>
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </Panel>
  );
}
