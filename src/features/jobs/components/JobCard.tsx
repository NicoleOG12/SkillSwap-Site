import { Link } from 'react-router-dom';
import { paths } from '@/app/paths';
import { truncate } from '@/utils/format';
import type { Job } from '../types';
import styles from './JobCard.module.css';

export function JobCard({ job }: { job: Job }) {
  return (
    <Link to={paths.user.job(job.id)} className={styles.card}>
      <h3 className={styles.title}>{job.titulo}</h3>
      <p className={styles.description}>
        {job.descricao ? truncate(job.descricao, 95) : 'Descrição não disponível'}
      </p>
    </Link>
  );
}
