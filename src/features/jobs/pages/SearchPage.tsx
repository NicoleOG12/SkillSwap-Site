import { useMemo, useState } from 'react';
import { TextField } from '@/components/ui/Field';
import { Panel } from '@/components/ui/Panel';
import { PageTitle } from '@/components/ui/PageTitle';
import { StateMessage } from '@/components/ui/StateMessage';
import { useAsync } from '@/hooks/useAsync';
import { JobCard } from '../components/JobCard';
import { listJobs } from '../jobService';
import styles from './UserJobPages.module.css';

function normalize(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function SearchPage() {
  const { data: jobs, loading, error } = useAsync(listJobs, []);
  const [term, setTerm] = useState('');

  const results = useMemo(() => {
    const needle = normalize(term.trim());
    if (!jobs || !needle) return jobs ?? [];
    return jobs.filter((job) =>
      normalize(`${job.titulo} ${job.area} ${job.descricao} ${job.localizacao}`).includes(needle),
    );
  }, [jobs, term]);

  return (
    <Panel>
      <PageTitle>Pesquisa de Vagas</PageTitle>
      <div className={styles.search}>
        <TextField
          label="Pesquisar vagas"
          type="search"
          placeholder="Título, área, descrição ou localização"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
      </div>
      {loading && <StateMessage kind="loading" />}
      {error && <StateMessage kind="error">Erro ao carregar vagas. Tente novamente mais tarde.</StateMessage>}
      {jobs && results.length === 0 && <StateMessage>Nenhuma vaga encontrada.</StateMessage>}
      {results.length > 0 && (
        <div className={styles.grid}>
          {results.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </Panel>
  );
}
