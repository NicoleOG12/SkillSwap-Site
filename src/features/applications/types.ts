export type ApplicationStatus = 'Aceito';

export interface Application {
  id: string;
  userId: string;
  jobId: string;
  dataCandidatura: string;
  status?: ApplicationStatus;
}

/** Candidatura já combinada com o nome do candidato (para listagens da empresa). */
export interface Candidate extends Application {
  nome: string;
}
