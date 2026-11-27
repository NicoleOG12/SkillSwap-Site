import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '@/assets/img/Logo-SkillSwap.png';
import { paths } from '@/app/paths';
import styles from './SplashPage.module.css';

const SPLASH_MS = 3000;

export function SplashPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => navigate(paths.login, { replace: true }), SPLASH_MS);
    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <div className={styles.page}>
      <img src={logo} alt="Logo Skill Swap" className={styles.logo} />
      <h1 className={styles.title}>Skill Swap</h1>
    </div>
  );
}
