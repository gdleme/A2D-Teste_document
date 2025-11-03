export interface Address {
  streetType: string;
  street: string;
  number: string;
  complement: string;
  zipCode: string;
  neighborhood: string;
  city: {
    code: string;
    description: string;
  };
  state: string;
  country: {
    code: string;
    description: string;
  };
}

export interface Telephone {
  areaCode: string;
  number: string;
}

export interface RegistrationStatus {
  code: string;
  date: string;
  reason: string;
}

export interface LegalNature {
  code: string;
  description: string;
}

export interface Cnae {
  code: string;
  description: string;
}

export interface Country {
  code: string;
  description: string;
}

export interface LegalRepresentative {
  cpf: string;
  name: string;
  qualification: string;
}

export interface Administrator {
  typeAdministrator: string;
  cpf: string;
  name: string;
  qualification: string;
  addedAt: string;
  country: Country;
  legalRepresentative: LegalRepresentative;
}

export interface Company {
  ni: string;
  establishmentType: string;
  tradeName: string;
  fantasyName: string;
  registrationStatus: RegistrationStatus;
  legalNature: LegalNature;
  incorporationDate: string;
  mainCnae: Cnae;
  secondaryCnaes?: Cnae[];
  address: Address;
  jurisdictionCity: {
    code: string;
    description: string;
  };
  phones: Telephone[];
  email: string;
  authorizedCapital: string;
  size: string;
  specialSituation: string;
  specialSituationDate: string;
  administrators: Administrator[];
}
