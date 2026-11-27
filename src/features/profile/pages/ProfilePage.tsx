import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import defaultAvatar from '@/assets/img/perfil.png';
import { editProfilePath, paths } from '@/app/paths';
import { Button } from '@/components/ui/Button';
import { Panel } from '@/components/ui/Panel';
import { SectionTitle } from '@/components/ui/PageTitle';
import { StateMessage } from '@/components/ui/StateMessage';
import { useToast } from '@/components/ui/Toast';
import { useAuth, useCurrentUser } from '@/features/auth/AuthContext';
import { CurriculumView } from '@/features/curriculum/components/CurriculumView';
import { getCurriculum } from '@/features/curriculum/curriculumService';
import { useAsync } from '@/hooks/useAsync';
import { getErrorMessage } from '@/utils/errors';
import { getProfile } from '../profileService';
import styles from './ProfilePage.module.css';

/** Perfil do usuário logado — usado pelas duas áreas (usuário e empresa). */
export function ProfilePage() {
  const { user, role } = useCurrentUser();
  const { logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const { data: profile, loading, error } = useAsync(() => getProfile(role, user.uid), [role, user.uid]);
  const [showCurriculum, setShowCurriculum] = useState(false);
  const curriculum = useAsync(
    () => (showCurriculum ? getCurriculum(user.uid) : Promise.resolve(null)),
    [showCurriculum, user.uid],
  );

  async function handleLogout() {
    try {
      await logout();
      navigate(paths.login, { replace: true });
    } catch (err) {
      toast.error(getErrorMessage(err, 'Erro ao sair da conta.'));
    }
  }

  const fallbackName = role === 'company' ? 'Nome da Empresa' : 'Nome do Usuário';

  return (
    <Panel>
      {loading && <StateMessage kind="loading" />}
      {error && <StateMessage kind="error">Erro ao carregar os dados do perfil.</StateMessage>}
      {!loading && !error && !profile && <StateMessage>Dados do perfil não encontrados.</StateMessage>}
      {profile && (
        <>
          <header className={styles.header}>
            <img
              src={profile.photoUrl || defaultAvatar}
              alt={`Foto de ${profile.nome || 'perfil'}`}
              className={styles.avatar}
            />
            <h1 className={styles.name}>{profile.nome || fallbackName}</h1>
            <Button variant="ghost" onClick={() => navigate(editProfilePath(role))}>
              Editar Perfil
            </Button>
          </header>

          <dl className={styles.info}>
            <div>
              <dt>Área de Atuação</dt>
              <dd>{profile.areaAtuacao || 'Área de atuação não definida'}</dd>
            </div>
            <div>
              <dt>Contato</dt>
              <dd>{profile.email || 'Contato não definido'}</dd>
            </div>
            <div>
              <dt>Localização</dt>
              <dd>{profile.localizacao || 'Localização não informada'}</dd>
            </div>
          </dl>

          <div className={styles.buttons}>
            {role === 'user' && (
              <>
                <Button onClick={() => setShowCurriculum((v) => !v)}>
                  {showCurriculum ? 'Ocultar Currículo' : 'Ver Currículo'}
                </Button>
                <Link to={paths.user.curriculum} className={styles.link}>
                  Editar currículo
                </Link>
              </>
            )}
            <Button variant="danger" onClick={handleLogout}>
              Sair
            </Button>
          </div>

          {showCurriculum && (
            <section className={styles.curriculum}>
              <SectionTitle>Currículo</SectionTitle>
              {curriculum.loading && <StateMessage kind="loading" />}
              {curriculum.error && <StateMessage kind="error">Erro ao carregar o currículo.</StateMessage>}
              {!curriculum.loading && !curriculum.error && !curriculum.data && (
                <StateMessage>Currículo não encontrado.</StateMessage>
              )}
              {curriculum.data && <CurriculumView curriculum={curriculum.data} />}
            </section>
          )}
        </>
      )}
    </Panel>
  );
}
