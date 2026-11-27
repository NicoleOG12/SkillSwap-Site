import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { TextAreaField, TextField } from '@/components/ui/Field';
import { joinList, splitList } from '@/utils/format';
import type { JobInput } from '../types';
import styles from './JobForm.module.css';

interface JobFormProps {
  initial?: JobInput;
  submitLabel: string;
  /** Lança erro em caso de falha; o formulário reabilita o botão. */
  onSubmit: (input: JobInput) => Promise<void>;
}

interface FormState {
  titulo: string;
  area: string;
  descricao: string;
  localizacao: string;
  salario: string;
  formaTrabalho: string;
  beneficios: string;
  exigencias: string;
}

function toFormState(job?: JobInput): FormState {
  return {
    titulo: job?.titulo ?? '',
    area: job?.area ?? '',
    descricao: job?.descricao ?? '',
    localizacao: job?.localizacao ?? '',
    salario: job?.salario ?? '',
    formaTrabalho: job?.formaTrabalho ?? '',
    beneficios: joinList(job?.beneficios ?? []),
    exigencias: joinList(job?.exigencias ?? []),
  };
}

/** Formulário compartilhado entre "Criar vaga" e "Editar vaga". */
export function JobForm({ initial, submitLabel, onSubmit }: JobFormProps) {
  const [form, setForm] = useState(() => toFormState(initial));
  const [submitting, setSubmitting] = useState(false);

  function bind(field: keyof FormState) {
    return {
      value: form[field],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setForm((prev) => ({ ...prev, [field]: e.target.value })),
      required: true,
    };
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit({
        titulo: form.titulo.trim(),
        area: form.area.trim(),
        descricao: form.descricao.trim(),
        localizacao: form.localizacao.trim(),
        salario: form.salario.trim(),
        formaTrabalho: form.formaTrabalho.trim(),
        beneficios: splitList(form.beneficios),
        exigencias: splitList(form.exigencias),
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <TextField label="Título da Vaga" {...bind('titulo')} />
      <TextField label="Área da Vaga" {...bind('area')} />
      <TextField label="Localização" {...bind('localizacao')} />
      <TextField label="Salário" {...bind('salario')} />
      <TextField
        label="Forma de Trabalho"
        placeholder="Remoto, Presencial, Híbrido"
        {...bind('formaTrabalho')}
      />
      <TextAreaField label="Descrição da vaga" {...bind('descricao')} />
      <TextField label="Benefícios" placeholder="Separados por vírgula" {...bind('beneficios')} />
      <TextField label="Exigências" placeholder="Separadas por vírgula" {...bind('exigencias')} />
      <Button type="submit" disabled={submitting}>
        {submitting ? 'Salvando...' : submitLabel}
      </Button>
    </form>
  );
}
