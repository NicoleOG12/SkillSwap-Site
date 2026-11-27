import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { homePath, paths } from '@/app/paths';
import { AuthShell } from '@/components/layout/AuthShell';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { useToast } from '@/components/ui/Toast';
import { getErrorMessage } from '@/utils/errors';
import { useAuth } from '../AuthContext';
import styles from './AuthPages.module.css';

export function LoginPage() {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    try {
      const role = await login(email.trim(), password);
      navigate(homePath(role), { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error, 'Erro ao fazer login.'));
      setSubmitting(false);
    }
  }

  return (
    <AuthShell title="Login">
      <form className={styles.form} onSubmit={handleSubmit}>
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="Digite seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <TextField
          label="Senha"
          type="password"
          autoComplete="current-password"
          placeholder="Digite sua senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Link to={paths.resetPassword} className={`${styles.link} ${styles.alignStart}`}>
          Esqueceu a senha?
        </Link>
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Entrando...' : 'Entrar'}
        </Button>
        <p className={styles.hint}>
          Não possui uma conta?{' '}
          <Link to={paths.register} className={styles.link}>
            Cadastre-se aqui
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
