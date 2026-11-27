import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { paths } from '@/app/paths';
import { AuthShell } from '@/components/layout/AuthShell';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { useToast } from '@/components/ui/Toast';
import { getErrorMessage } from '@/utils/errors';
import { isValidEmail } from '@/utils/validators';
import { useAuth } from '../AuthContext';
import styles from './AuthPages.module.css';

type Tab = 'user' | 'company';

const EMPTY = { documento: '', nome: '', data: '', telefone: '', email: '', password: '' };

export function RegisterPage() {
  const { registerUser, registerCompany } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('user');
  const [form, setForm] = useState(EMPTY);
  const [submitting, setSubmitting] = useState(false);

  const isCompany = tab === 'company';

  function change(field: keyof typeof EMPTY) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  function switchTab(next: Tab) {
    setTab(next);
    setForm(EMPTY);
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const values = { ...form, email: form.email.trim(), nome: form.nome.trim() };
    if (Object.values(values).some((v) => !v)) {
      toast.error('Por favor, preencha todos os campos.');
      return;
    }
    if (!isValidEmail(values.email)) {
      toast.error('Email inválido.');
      return;
    }
    setSubmitting(true);
    try {
      const base = {
        nome: values.nome,
        email: values.email,
        password: values.password,
        telefone: values.telefone,
      };
      if (isCompany) {
        await registerCompany({ ...base, cnpj: values.documento, dataFundacao: values.data });
        toast.success('Empresa cadastrada com sucesso!');
        navigate(paths.company.candidateFeed, { replace: true });
      } else {
        await registerUser({ ...base, cpf: values.documento, dataNascimento: values.data });
        toast.success('Usuário cadastrado com sucesso!');
        navigate(paths.user.feed, { replace: true });
      }
    } catch (error) {
      toast.error(getErrorMessage(error, 'Erro ao realizar o cadastro.'));
      setSubmitting(false);
    }
  }

  return (
    <AuthShell title="Cadastro" wide>
      <div className={styles.tabs} role="tablist" aria-label="Tipo de conta">
        {(['user', 'company'] as const).map((value) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={tab === value}
            className={`${styles.tab} ${tab === value ? styles.tabActive : ''}`}
            onClick={() => switchTab(value)}
          >
            {value === 'user' ? 'Usuário' : 'Empresa'}
          </button>
        ))}
      </div>

      <form className={`${styles.form} ${styles.registerForm}`} onSubmit={handleSubmit}>
        <TextField
          label={isCompany ? 'CNPJ' : 'CPF'}
          placeholder={isCompany ? 'Digite o CNPJ da empresa' : 'Digite seu CPF'}
          value={form.documento}
          onChange={change('documento')}
          required
        />
        <TextField
          label={isCompany ? 'Nome da Empresa' : 'Nome'}
          autoComplete={isCompany ? 'organization' : 'name'}
          placeholder={isCompany ? 'Digite o nome da empresa' : 'Digite seu nome'}
          value={form.nome}
          onChange={change('nome')}
          required
        />
        <TextField
          label={isCompany ? 'Data de Fundação' : 'Data de Nascimento'}
          type="date"
          value={form.data}
          onChange={change('data')}
          required
        />
        <TextField
          label="Telefone"
          type="tel"
          autoComplete="tel"
          placeholder={isCompany ? 'Digite o telefone da empresa' : 'Digite seu telefone'}
          value={form.telefone}
          onChange={change('telefone')}
          required
        />
        <TextField
          label={isCompany ? 'Email da Empresa' : 'Email'}
          type="email"
          autoComplete="email"
          placeholder={isCompany ? 'Digite o email da empresa' : 'Digite seu email'}
          value={form.email}
          onChange={change('email')}
          required
        />
        <TextField
          label="Senha"
          type="password"
          autoComplete="new-password"
          placeholder="Digite sua senha"
          value={form.password}
          onChange={change('password')}
          required
        />
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Registrando...' : 'Registrar'}
        </Button>
      </form>
    </AuthShell>
  );
}
