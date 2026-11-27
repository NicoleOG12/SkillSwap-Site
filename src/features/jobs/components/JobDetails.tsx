import type { ReactNode } from 'react';
import { PageTitle } from '@/components/ui/PageTitle';
import type { Job } from '../types';
import styles from './JobDetails.module.css';

function BulletList({ items, empty }: { items: string[]; empty: string }) {
  if (items.length === 0) return <p className={styles.text}>{empty}</p>;
  return (
    <div>
      {items.map((item) => (
        <p key={item} className={styles.text}>
          — {item}
        </p>
      ))}
    </div>
  );
}

interface JobDetailsProps {
  job: Job;
  /** Botões de ação (candidatar / editar / excluir) */
  actions?: ReactNode;
}

/** Visualização completa de uma vaga — compartilhada entre usuário e empresa. */
export function JobDetails({ job, actions }: JobDetailsProps) {
  return (
    <>
      <PageTitle>{job.titulo}</PageTitle>

      <dl className={styles.facts}>
        <div className={styles.fact}>
          <dt>Localização</dt>
          <dd>{job.localizacao || 'Localização não disponível'}</dd>
        </div>
        <div className={styles.fact}>
          <dt>Salário</dt>
          <dd>R$ {job.salario || '0,00'}</dd>
        </div>
        <div className={styles.fact}>
          <dt>Forma de trabalho</dt>
          <dd>{job.formaTrabalho || 'Forma de trabalho não especificada'}</dd>
        </div>
      </dl>

      <h3 className={styles.heading}>Benefícios</h3>
      <BulletList items={job.beneficios} empty="Benefícios não disponíveis" />

      <h3 className={styles.heading}>Descrição</h3>
      <p className={styles.text}>{job.descricao || 'Descrição não disponível'}</p>

      <h3 className={styles.heading}>Exigências</h3>
      <BulletList items={job.exigencias} empty="Exigências não disponíveis" />

      {actions && <div className={styles.actions}>{actions}</div>}
    </>
  );
}
