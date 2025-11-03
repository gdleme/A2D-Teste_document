import type { Company } from '../domain/company';
import type { CompanyDTO } from '../dto/company';

export function companyMapper(company: CompanyDTO): Company {
  return {
    ni: company.ni,
    establishmentType: company.tipoEstabelecimento,
    tradeName: company.nomeEmpresarial,
    fantasyName: company.nomeFantasia,
    registrationStatus: {
      code: company.situacaoCadastral.codigo,
      date: company.situacaoCadastral.data,
      reason: company.situacaoCadastral.motivo
    },
    legalNature: {
      code: company.naturezaJuridica.codigo,
      description: company.naturezaJuridica.descricao
    },
    incorporationDate: company.dataAbertura,
    mainCnae: {
      code: company.cnaePrincipal.codigo,
      description: company.cnaePrincipal.descricao
    },
    secondaryCnaes: company.cnaesSecundarios?.map((cnae) => ({
      code: cnae.codigo,
      description: cnae.descricao
    })),
    address: {
      streetType: company.endereco.tipoLogradouro,
      street: company.endereco.logradouro,
      number: company.endereco.numero,
      complement: company.endereco.complemento,
      zipCode: company.endereco.cep,
      neighborhood: company.endereco.bairro,
      city: {
        code: company.endereco.municipio.codigo,
        description: company.endereco.municipio.descricao
      },
      state: company.endereco.uf,
      country: {
        code: company.endereco.pais.codigo,
        description: company.endereco.pais.descricao
      }
    },
    jurisdictionCity: {
      code: company.municipioJurisdicao.codigo,
      description: company.municipioJurisdicao.descricao
    },
    phones: company.telefones.map((phone) => ({
      areaCode: phone.ddd,
      number: phone.numero
    })),
    email: company.correioEletronico,
    authorizedCapital: company.capitalSocial,
    size: company.porte,
    specialSituation: company.situacaoEspecial,
    specialSituationDate: company.dataSituacaoEspecial,
    administrators: company.socios.map((administrator) => ({
      typeAdministrator: administrator.tipoSocio,
      cpf: administrator.cpf,
      name: administrator.nome,
      qualification: administrator.qualificacao,
      addedAt: administrator.dataInclusao,
      country: {
        code: administrator.pais.codigo,
        description: administrator.pais.descricao
      },
      legalRepresentative: {
        cpf: administrator.representanteLegal.cpf,
        name: administrator.representanteLegal.nome,
        qualification: administrator.representanteLegal.qualificacao
      }
    }))
  };
}
