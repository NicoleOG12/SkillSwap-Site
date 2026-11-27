import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import styles from './AppShell.module.css';

/** Layout da área logada: navbar fixa + conteúdo centralizado. */
export function AppShell() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <Outlet />
      </main>
    </>
  );
}
