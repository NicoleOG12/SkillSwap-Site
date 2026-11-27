import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import defaultAvatar from '@/assets/img/perfil.png';
import { profilePath } from '@/app/paths';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { Panel } from '@/components/ui/Panel';
import { PageTitle } from '@/components/ui/PageTitle';
import { StateMessage } from '@/components/ui/StateMessage';
import { useToast } from '@/components/ui/Toast';
import { useCurrentUser } from '@/features/auth/AuthContext';
import { useAsync } from '@/hooks/useAsync';
import { getErrorMessage } from '@/utils/errors';
import { isValidEmail } from '@/utils/validators';
import { getProfile, updateProfile } from '../profileService';
import type { Profile } from '../types';
import styles from './EditProfilePage.module.css';

const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

function EditProfileForm({ profile }: { profile: Profile }) {
  const { user, role } = useCurrentUser();
  const toast = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nome: profile.nome,
    email: profile.email,
    areaAtuacao: profile.areaAtuacao,
    localizacao: profile.localizacao,
  });
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const previewRef = useRef<string | null>(null);

  // libera o object URL ao trocar de foto ou desmontar
  useEffect(
    () => () => {
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    },
    [],
  );

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (file && (!file.type.startsWith('image/') || file.size > MAX_PHOTO_BYTES)) {
      toast.error('Escolha uma imagem de até 5 MB.');
      e.target.value = '';
      return;
    }
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    previewRef.current = file ? URL.createObjectURL(file) : null;
    setPreview(previewRef.current);
    setPhoto(file);
  }

  function bind(field: keyof typeof form) {
    return {
      value: form[field],
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setForm((prev) => ({ ...prev, [field]: e.target.value })),
    };
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nome = form.nome.trim();
    const email = form.email.trim();
    if (!nome || !isValidEmail(email)) {
      toast.error('Preencha o nome e um email válido.');
      return;
    }
    setSubmitting(true);
    try {
      await updateProfile(
        role,
        user.uid,
        {
          nome,
          email,
          areaAtuacao: form.areaAtuacao.trim(),
          localizacao: form.localizacao.trim(),
        },
        photo,
      );
      toast.success('Perfil atualizado com sucesso!');
      navigate(profilePath(role));
    } catch (error) {
      toast.error(getErrorMessage(error, 'Erro ao atualizar o perfil. Tente novamente.'));
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.photo}>
        <img src={preview || profile.photoUrl || defaultAvatar} alt="Foto de perfil" className={styles.avatar} />
        <TextField label="Alterar foto" type="file" accept="image/*" onChange={handlePhoto} />
      </div>
      <TextField label="Nome" required {...bind('nome')} />
      <TextField label="Contato (email)" type="email" required {...bind('email')} />
      <TextField label="Área de Atuação" {...bind('areaAtuacao')} />
      <TextField label="Localização" {...bind('localizacao')} />
      <Button type="submit" disabled={submitting}>
        {submitting ? 'Salvando...' : 'Salvar Alterações'}
      </Button>
    </form>
  );
}

export function EditProfilePage() {
  const { user, role } = useCurrentUser();
  const { data: profile, loading, error } = useAsync(() => getProfile(role, user.uid), [role, user.uid]);

  return (
    <Panel>
      <PageTitle>Editar Perfil</PageTitle>
      {loading && <StateMessage kind="loading" />}
      {error && <StateMessage kind="error">Erro ao carregar os dados do perfil.</StateMessage>}
      {!loading && !error && !profile && <StateMessage>Perfil não encontrado.</StateMessage>}
      {profile && <EditProfileForm profile={profile} />}
    </Panel>
  );
}
