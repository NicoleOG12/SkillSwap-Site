import { useId, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import styles from './Field.module.css';

interface BaseProps {
  label: string;
  error?: string;
}

function Wrapper({
  id,
  label,
  error,
  children,
}: BaseProps & { id: string; children: React.ReactNode }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {children}
      {error && (
        <span id={`${id}-error`} role="alert" className={styles.error}>
          {error}
        </span>
      )}
    </div>
  );
}

export function TextField({
  label,
  error,
  id,
  ...rest
}: BaseProps & InputHTMLAttributes<HTMLInputElement>) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <Wrapper id={inputId} label={label} error={error}>
      <input
        id={inputId}
        className={styles.control}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...rest}
      />
    </Wrapper>
  );
}

export function TextAreaField({
  label,
  error,
  id,
  ...rest
}: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <Wrapper id={inputId} label={label} error={error}>
      <textarea
        id={inputId}
        className={`${styles.control} ${styles.textarea}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...rest}
      />
    </Wrapper>
  );
}

export function SelectField({
  label,
  error,
  id,
  children,
  ...rest
}: BaseProps & SelectHTMLAttributes<HTMLSelectElement>) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <Wrapper id={inputId} label={label} error={error}>
      <select
        id={inputId}
        className={styles.control}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...rest}
      >
        {children}
      </select>
    </Wrapper>
  );
}
