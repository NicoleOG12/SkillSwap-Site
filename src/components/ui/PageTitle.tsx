import type { ReactNode } from 'react';
import styles from './PageTitle.module.css';

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className={styles.title}>{children}</h1>;
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className={styles.section}>{children}</h2>;
}
