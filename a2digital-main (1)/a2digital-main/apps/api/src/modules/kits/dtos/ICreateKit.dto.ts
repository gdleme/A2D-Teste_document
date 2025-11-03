export interface ICreateKitDTO {
  title: string;
  externalId?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ICreateKitNetOfficeDTO {
  id: string;
  protocol: string;
}

export interface ICreateOtherKitDTO {
  cities: {
    id: string;
    label: string;
  };
  kits: {
    id: string;
    label: string;
  };
  description: string;
}

export interface ITotalValuesKitPricesDTO {
  cityId: string;
  totalFees: number;
  totalCosts: number;
  total: number;
}
