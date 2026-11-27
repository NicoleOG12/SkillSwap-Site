import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { SelectField, TextAreaField, TextField } from '@/components/ui/Field';
import { SectionTitle } from '@/components/ui/PageTitle';
import { EDUCATION_LEVELS, SCHEDULES, type CurriculumInput } from '../types';
import styles from './CurriculumForm.module.css';

const EMPTY: CurriculumInput = {
  nome: '',
  endereco: '',
  dataNascimento: '',
  estadoCivil: '',
  sexo: '',
  nivelEscolaridade: '',
  instituicao: '',
  curso: '',
  inicio: '',
  termino: '',
  horarioLetivo: '',
  experiencia: '',
  portfolio: '',
};

interface CurriculumFormProps {
  initial?: CurriculumInput | null;
  submitLabel: string;
  /** Lança erro em caso de falha; o formulário reabilita o botão. */
  onSubmit: (input: CurriculumInput) => Promise<void>;
}

export function CurriculumForm({ initial, submitLabel, onSubmit }: CurriculumFormProps) {
  const [form, setForm] = useState<CurriculumInput>({ ...EMPTY, ...initial });
  const [submitting, setSubmitting] = useState(false);

  function bind(field: keyof CurriculumInput) {
    return {
      value: form[field],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        setForm((prev) => ({ ...prev, [field]: e.target.value })),
    };
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    try {
      const trimmed = Object.fromEntries(
        Object.entries(form).map(([key, value]) => [key, value.trim()]),
      ) as unknown as CurriculumInput;
      await onSubmit(trimmed);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <fieldset className={styles.section}>
        <SectionTitle>Dados Pessoais</SectionTitle>
        <TextField label="Nome" autoComplete="name" required {...bind('nome')} />
        <TextField label="Endereço" autoComplete="street-address" required {...bind('endereco')} />
        <TextField label="Data de Nascimento" type="date" required {...bind('dataNascimento')} />
        <TextField label="Estado Civil" required {...bind('estadoCivil')} />
        <TextField label="Sexo" required {...bind('sexo')} />
      </fieldset>

      <fieldset className={styles.section}>
        <SectionTitle>Formação Acadêmica</SectionTitle>
        <SelectField label="Nível de Escolaridade" required {...bind('nivelEscolaridade')}>
          <option value="">Selecione</option>
          {EDUCATION_LEVELS.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </SelectField>
        <TextField label="Instituição" required {...bind('instituicao')} />
        <TextField label="Curso" required {...bind('curso')} />
        <div className={styles.dateRange}>
          <TextField label="Início" type="date" required {...bind('inicio')} />
          <TextField label="Término" type="date" required {...bind('termino')} />
        </div>

        <div role="radiogroup" aria-labelledby="schedule-label" className={styles.radios}>
          <span id="schedule-label">Horário Letivo</span>
          {SCHEDULES.map((option) => (
            <label key={option} className={styles.radio}>
              <input
                type="radio"
                name="horarioLetivo"
                value={option}
                checked={form.horarioLetivo === option}
                onChange={(e) => setForm((prev) => ({ ...prev, horarioLetivo: e.target.value }))}
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.section}>
        <SectionTitle>Experiência Profissional</SectionTitle>
        <TextAreaField
          label="Descreva suas experiências profissionais anteriores"
          placeholder="Exemplo: Trabalhei como desenvolvedor de software na Empresa X..."
          required
          {...bind('experiencia')}
        />
      </fieldset>

      <fieldset className={styles.section}>
        <SectionTitle>Portfólio</SectionTitle>
        <TextField
          label="Link do portfólio (ex.: GitHub)"
          type="url"
          placeholder="https://github.com/seu-usuario"
          {...bind('portfolio')}
        />
      </fieldset>

      <Button type="submit" disabled={submitting}>
        {submitting ? 'Salvando...' : submitLabel}
      </Button>
    </form>
  );
}
