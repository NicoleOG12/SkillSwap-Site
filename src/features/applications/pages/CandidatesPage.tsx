import { useParams } from 'react-router-dom';
import { paths } from '@/app/paths';
import { ListLink } from '@/components/ui/ListLink';
import { Panel } from '@/components/ui/Panel';
import { PageTitle } from '@/components/ui/PageTitle';
import { StateMessage } from '@/components/ui/StateMessage';
import { useAsync } from '@/hooks/useAsync';
import { listCandidates } from '../applicationService';
import styles from './CandidatePages.module.css';

export function CandidatesPage() {
  const { jobId = '' } = useParams();
  const { data: candidates, loading, error } = useAsync(() => listCandidates(jobId), [jobId]);

  return (
    <Panel>
      <PageTitle>Currículos</PageTitle>
      {loading && <StateMessage kind="loading" />}
      {error && <StateMessage kind="error">Erro ao carregar os currículos. Tente novamente.</StateMessage>}
      {candidates && candidates.length === 0 && (
        <StateMessage>Nenhum candidato se inscreveu nesta vaga.</StateMessage>
      )}
      {candidates && candidates.length > 0 && (
        <div className={styles.list}>
          {candidates.map((candidate) => (
            <ListLink key={candidate.id} to={paths.company.candidate(jobId, candidate.userId)}>
              {candidate.nome}
              {candidate.status === 'Aceito' && ' — aceito'}
            </ListLink>
          ))}
        </div>
      )}
    </Panel>
  );
}
