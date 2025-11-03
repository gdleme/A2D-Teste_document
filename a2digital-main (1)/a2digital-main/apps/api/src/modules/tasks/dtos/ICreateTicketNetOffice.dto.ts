export interface ICreateTicketNetOfficeJobDTO {
  // user: string;
  // operator: string;
  subject: string;
  description: string;
  // openingChannel: string;
  // category: string;
  // type: string;
  companyId: number;
  // template: string;
  projectId: number;
}

export interface ICreateTicketNetOfficeAPIDTO {
  usuario: string;
  operador: string;
  assunto: string;
  descricao: string;
  canal_abertura: string;
  categoria: string;
  tipo: string;
  cliente_id: number;
  template: number;
  relacao_id: number;
}

export interface ICreateTicketNetOfficeDTO {
  id_ticket: string;
  protocolo: string;
  resposta: string;
}
