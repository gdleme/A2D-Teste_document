export interface ICompany {
  id: string;
  nome: string;
  nome_fantasia: string;
  documento: string;
  endereco_principal: string;
  endereco_numero: string;
  endereco_complemento: string;
  bairro: string;
  cep: string;
  cidade: string;
  estado: string;
  latitude: string | null;
  longitude: string | null;
  telefone1: string;
  telefone2: string;
  tipo: string;
  status: string;
  email: string;
  data_cadastro: string;
  referencia: string;
  sexo: string;
  grupo: string;
  site: string;
  error?: string;
  'error-number'?: string;
}
