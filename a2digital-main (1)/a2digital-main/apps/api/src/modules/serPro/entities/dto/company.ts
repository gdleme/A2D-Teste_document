export interface AddressDTO {
  tipoLogradouro: string;
  logradouro: string;
  numero: string;
  complemento: string;
  cep: string;
  bairro: string;
  municipio: {
    codigo: string;
    descricao: string;
  };
  uf: string;
  pais: {
    codigo: string;
    descricao: string;
  };
}

export interface TelephoneDTO {
  ddd: string;
  numero: string;
}

export interface RegistrationStatusDTO {
  codigo: string;
  data: string;
  motivo: string;
}

export interface LegalNatureDTO {
  codigo: string;
  descricao: string;
}

export interface CnaeDTO {
  codigo: string;
  descricao: string;
}

export interface CountryDTO {
  codigo: string;
  descricao: string;
}

export interface LegalRepresentativeDTO {
  cpf: string;
  nome: string;
  qualificacao: string;
}

export interface AdministratorDTO {
  tipoSocio: string;
  cpf: string;
  nome: string;
  qualificacao: string;
  dataInclusao: string;
  pais: CountryDTO;
  representanteLegal: LegalRepresentativeDTO;
}

export interface CompanyDTO {
  ni: string;
  tipoEstabelecimento: string;
  nomeEmpresarial: string;
  nomeFantasia: string;
  situacaoCadastral: RegistrationStatusDTO;
  naturezaJuridica: LegalNatureDTO;
  dataAbertura: string;
  cnaePrincipal: CnaeDTO;
  cnaesSecundarios?: CnaeDTO[];
  endereco: AddressDTO;
  municipioJurisdicao: {
    codigo: string;
    descricao: string;
  };
  telefones: TelephoneDTO[];
  correioEletronico: string;
  capitalSocial: string;
  porte: string;
  situacaoEspecial: string;
  dataSituacaoEspecial: string;
  socios: AdministratorDTO[];
}
