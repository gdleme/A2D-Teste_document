export interface IProject {
  id: string;
  titulo: string;
  status: string;
  categoria: string;
  operador: string;
  aberto: string;
  cod_ref: string | null;
  data_criacao: string;
  cliente_id: string;
  cliente_nome: string;
}
