export type UserRole = 'user' | 'company';

interface RegistrationBase {
  nome: string;
  email: string;
  password: string;
  telefone: string;
}

export interface UserRegistration extends RegistrationBase {
  cpf: string;
  dataNascimento: string;
}

export interface CompanyRegistration extends RegistrationBase {
  cnpj: string;
  dataFundacao: string;
}
