export interface JobInput {
  titulo: string;
  area: string;
  descricao: string;
  localizacao: string;
  salario: string;
  formaTrabalho: string;
  beneficios: string[];
  exigencias: string[];
}

export interface Job extends JobInput {
  id: string;
  empresaId: string;
  dataPublicacao: string;
}
