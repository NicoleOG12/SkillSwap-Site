import type { ReactNode } from 'react';
import { SectionTitle } from '@/components/ui/PageTitle';
import { formatDate, formatDateTime } from '@/utils/format';
import { safeUrl } from '@/utils/validators';
import type { Curriculum } from '../types';
import styles from './CurriculumView.module.css';

const MISSING = 'Não informado';

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <p className={styles.row}>
      <strong>{label}:</strong> {children}
    </p>
  );
}

/** Exibição somente leitura do currículo — usada no perfil do usuário e pela empresa. */
export function CurriculumView({ curriculum: c }: { curriculum: Curriculum }) {
  const portfolio = safeUrl(c.portfolio);
  return (
    <div className={styles.view}>
      <Row label="Nome">{c.nome || MISSING}</Row>
      <Row label="Endereço">{c.endereco || MISSING}</Row>
      <Row label="Data de Nascimento">{formatDate(c.dataNascimento) || MISSING}</Row>
      <Row label="Estado Civil">{c.estadoCivil || MISSING}</Row>
      <Row label="Sexo">{c.sexo || MISSING}</Row>
      <Row label="Experiência">{c.experiencia || MISSING}</Row>

      <SectionTitle>Formação Acadêmica</SectionTitle>
      <Row label="Nível de Escolaridade">{c.nivelEscolaridade || MISSING}</Row>
      <Row label="Instituição">{c.instituicao || MISSING}</Row>
      <Row label="Curso">{c.curso || MISSING}</Row>
      <Row label="Início">{formatDate(c.inicio) || MISSING}</Row>
      <Row label="Término">{formatDate(c.termino) || MISSING}</Row>
      <Row label="Horário Letivo">{c.horarioLetivo || MISSING}</Row>

      <SectionTitle>Portfólio</SectionTitle>
      <Row label="Link">
        {portfolio ? (
          <a href={portfolio} target="_blank" rel="noopener noreferrer">
            Ver Portfólio
          </a>
        ) : (
          MISSING
        )}
      </Row>

      {c.dataAtualizacao && (
        <Row label="Última atualização">{formatDateTime(c.dataAtualizacao)}</Row>
      )}
    </div>
  );
}
