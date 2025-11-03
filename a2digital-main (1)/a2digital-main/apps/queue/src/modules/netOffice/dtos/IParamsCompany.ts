export interface IParamsCompany {
  id?: string;
  name?: string;
  limit?: string;
  document?: string;
  status?: 'Cliente' | 'Lead' | 'Contato';
}
