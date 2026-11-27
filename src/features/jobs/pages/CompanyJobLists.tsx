import { Panel } from '@/components/ui/Panel';
import { PageTitle } from '@/components/ui/PageTitle';
import { ListLink } from '@/components/ui/ListLink';
import { StateMessage } from '@/components/ui/StateMessage';
import { useCurrentUser } from '@/features/auth/AuthContext';
import { useAsync } from '@/hooks/useAsync';
import { paths } from '@/app/paths';
import { listJobsByCompany } from '../jobService';
import styles from './CompanyJobPages.module.css';

interface CompanyJobListProps {
  title: string;
  linkTo: (jobId: string) => string;
}

function CompanyJobList({ title, linkTo }: CompanyJobListProps) {
  const { user } = useCurrentUser();
  const { data: jobs, loading, error } = useAsync(() => listJobsByCompany(user.uid), [user.uid]);

  return (
    <Panel>
      <PageTitle>{title}</PageTitle>
      {loading && <StateMessage kind="loading" />}
      {error && <StateMessage kind="error">Erro ao carregar as vagas. Tente novamente.</StateMessage>}
      {jobs && jobs.length === 0 && <StateMessage>Você ainda não criou nenhuma vaga.</StateMessage>}
      {jobs && jobs.length > 0 && (
        <div className={styles.list}>
          {jobs.map((job) => (
            <ListLink key={job.id} to={linkTo(job.id)}>
              {job.titulo}
            </ListLink>
          ))}
        </div>
      )}
    </Panel>
  );
}

/** Feed de currículos: escolhe a vaga para ver seus candidatos. */
export function CandidateFeedPage() {
  return <CompanyJobList title="Feed de Currículos" linkTo={(id) => paths.company.candidates(id)} />;
}

export function MyJobsPage() {
  return <CompanyJobList title="Minhas Vagas" linkTo={(id) => paths.company.job(id)} />;
}
