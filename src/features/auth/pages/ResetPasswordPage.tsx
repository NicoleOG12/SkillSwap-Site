import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { paths } from '@/app/paths';
import { AuthShell } from '@/components/layout/AuthShell';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { useToast } from '@/components/ui/Toast';
import { getErrorMessage } from '@/utils/errors';
import { isValidEmail } from '@/utils/validators';
import { requestPasswordReset } from '../authService';
import styles from './AuthPages.module.css';

export function ResetPasswordPage() {
  const toast = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const value = email.trim();
    if (!isValidEmail(value)) {
      toast.error('Por favor, insira um email válido.');
      return;
    }
    setSubmitting(true);
    try {
      await requestPasswordReset(value);
      toast.success('Email de redefinição enviado. Verifique sua caixa de entrada.');
      navigate(paths.login);
    } catch (error) {
      toast.error(getErrorMessage(error, 'Erro ao redefinir a senha. Verifique o email inserido.'));
      setSubmitting(false);
    }
  }

  return (
    <AuthShell title="Redefinir Senha">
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
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Enviando...' : 'Redefinir Senha'}
        </Button>
        <p className={styles.hint}>
          Lembrei minha senha!{' '}
          <Link to={paths.login} className={styles.link}>
            Voltar para o login
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
