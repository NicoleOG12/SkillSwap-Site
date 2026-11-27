import { NavLink } from 'react-router-dom';
import logo from '@/assets/img/Logo-SkillSwap.png';
import { paths } from '@/app/paths';
import { useCurrentUser } from '@/features/auth/AuthContext';
import type { UserRole } from '@/features/auth/types';
import styles from './Navbar.module.css';

interface NavItem {
  label: string;
  to: string;
}

const NAV_ITEMS: Record<UserRole, NavItem[]> = {
  user: [
    { label: 'Feed de Vagas', to: paths.user.feed },
    { label: 'Pesquisa', to: paths.user.search },
    { label: 'Notificações', to: paths.user.notifications },
    { label: 'Perfil', to: paths.user.profile },
  ],
  company: [
    { label: 'Feed de Currículos', to: paths.company.candidateFeed },
    { label: 'Criar Vaga', to: paths.company.newJob },
    { label: 'Minhas Vagas', to: paths.company.jobs },
    { label: 'Perfil', to: paths.company.profile },
  ],
};

export function Navbar() {
  const { role } = useCurrentUser();
  return (
    <header className={styles.navbar}>
      <div className={styles.brand}>
        <img src={logo} alt="" className={styles.logo} />
        <span className={styles.name}>Skill Swap</span>
      </div>
      <nav aria-label="Principal">
        <ul className={styles.links}>
          {NAV_ITEMS[role].map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
