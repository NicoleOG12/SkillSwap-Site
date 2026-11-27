import { Link } from 'react-router-dom';
import styles from './ListLink.module.css';

/** Item de lista clicável com borda e glow no hover (feeds da empresa). */
export function ListLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className={styles.item}>
      {children}
    </Link>
  );
}
