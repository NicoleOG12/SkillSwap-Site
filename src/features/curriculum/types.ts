export interface CurriculumInput {
  nome: string;
  endereco: string;
  dataNascimento: string;
  estadoCivil: string;
  sexo: string;
  nivelEscolaridade: string;
  instituicao: string;
  curso: string;
  inicio: string;
  termino: string;
  horarioLetivo: string;
  experiencia: string;
  portfolio: string;
}

export interface Curriculum extends CurriculumInput {
  dataAtualizacao: string;
}

export const EDUCATION_LEVELS = ['Ensino Médio', 'Ensino Superior', 'Pós-Graduação'] as const;
export const SCHEDULES = ['Matutino', 'Vespertino', 'Noturno', 'A distância'] as const;
