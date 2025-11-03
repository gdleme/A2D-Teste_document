export interface ISintegraWSService {
  execute(params: ISintegraWSService.Params): Promise<ISintegraWSService.Result>;
}

export interface SintegraWS {
  code: string;
  status: string;
  message: string;
  nome_empresarial: string;
  cnpj: string;
  inscricao_estadual: string;
  tipo_inscricao: string;
  data_situacao_cadastral: string;
  situacao_cnpj: string;
  situacao_ie: 'Ativo' | 'Inativo' | 'Baixado';
  nome_fantasia: string;
  data_inicio_atividade: string;
  regime_tributacao: string;
  informacao_ie_como_destinatario: string;
  porte_empresa: string;
  cnae_principal: CnaePrincipal;
  data_fim_atividade: string;
  uf: string;
  municipio: string;
  logradouro: string;
  complemento: string;
  cep: string;
  numero: string;
  bairro: string;
  ibge: Ibge;
}

export interface CnaePrincipal {
  code: string;
  text: string;
}

export interface Ibge {
  codigo_municipio: string;
  codigo_uf: string;
}

export namespace ISintegraWSService {
  export type Params = {
    ie?: string;
    uf?: string;
    cnpj?: string;
  };

  export type Result = SintegraWS;
}
