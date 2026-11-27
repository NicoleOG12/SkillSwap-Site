import type { ReactNode } from 'react';
import logo from '@/assets/img/Logo-SkillSwap.png';
import styles from './AuthShell.module.css';

interface AuthShellProps {
  title: string;
  wide?: boolean;
  children: ReactNode;
}

/** Layout das telas públicas: logo no canto + cartão central com glow. */
export function AuthShell({ title, wide = false, children }: AuthShellProps) {
  return (
    <div className={styles.page}>
      <div className={styles.brand}>
        <img src={logo} alt="" className={styles.logo} />
        <span className={styles.name}>Skill Swap</span>
      </div>
      <main className={`${styles.card} ${wide ? styles.wide : ''}`}>
        <h1 className={styles.title}>{title}</h1>
        {children}
      </main>
    </div>
  );
}
