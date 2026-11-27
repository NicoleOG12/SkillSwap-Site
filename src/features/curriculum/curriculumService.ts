import { doc, getDoc, setDoc, type DocumentData } from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/collections';
import { db } from '@/lib/firebase';
import type { Curriculum, CurriculumInput } from './types';

function toCurriculum(data: DocumentData): Curriculum {
  // `Formacao` é um array posicional: [nível, instituição, curso, início, término]
  const [nivel = '', instituicao = '', curso = '', inicio = '', termino = ''] = Array.isArray(
    data.Formacao,
  )
    ? data.Formacao
    : [];
  return {
    nome: data.Nome ?? '',
    endereco: data.Endereco ?? '',
    dataNascimento: data.DataNascimento ?? '',
    estadoCivil: data.EstadoCivil ?? '',
    sexo: data.Sexo ?? '',
    nivelEscolaridade: nivel,
    instituicao,
    curso,
    inicio,
    termino,
    horarioLetivo: data.HorarioLetivo ?? '',
    experiencia: data.Experiencia ?? '',
    portfolio: data.PdfLink ?? '',
    dataAtualizacao: data.Data_Atualizacao ?? '',
  };
}

/** Retorna null quando o usuário ainda não cadastrou currículo. */
export async function getCurriculum(userId: string): Promise<Curriculum | null> {
  const snapshot = await getDoc(doc(db, COLLECTIONS.curricula, userId));
  return snapshot.exists() ? toCurriculum(snapshot.data()) : null;
}

export function saveCurriculum(userId: string, input: CurriculumInput): Promise<void> {
  return setDoc(doc(db, COLLECTIONS.curricula, userId), {
    Data_Atualizacao: new Date().toISOString(),
    Experiencia: input.experiencia,
    Formacao: [
      input.nivelEscolaridade,
      input.instituicao,
      input.curso,
      input.inicio,
      input.termino,
    ],
    Id_Usuario: doc(db, COLLECTIONS.users, userId),
    DataNascimento: input.dataNascimento,
    Endereco: input.endereco,
    EstadoCivil: input.estadoCivil,
    HorarioLetivo: input.horarioLetivo,
    Nome: input.nome,
    PdfLink: input.portfolio,
    Sexo: input.sexo,
  });
}
