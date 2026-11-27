export interface AppNotification {
  /** posição no array do documento (o Firestore não dá id aos itens) */
  index: number;
  mensagem: string;
  vagaId: string;
  data: Date;
  lida: boolean;
}
