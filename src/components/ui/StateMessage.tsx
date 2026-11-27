import type { ReactNode } from 'react';
import styles from './StateMessage.module.css';

interface StateMessageProps {
  kind?: 'loading' | 'empty' | 'error';
  children?: ReactNode;
}

const DEFAULTS = {
  loading: 'Carregando...',
  empty: 'Nada por aqui ainda.',
  error: 'Ocorreu um erro. Tente novamente mais tarde.',
};

export function StateMessage({ kind = 'empty', children }: StateMessageProps) {
  return (
    <p
      className={`${styles.message} ${kind === 'error' ? styles.error : ''}`}
      role={kind === 'error' ? 'alert' : 'status'}
    >
      {children ?? DEFAULTS[kind]}
    </p>
  );
}
