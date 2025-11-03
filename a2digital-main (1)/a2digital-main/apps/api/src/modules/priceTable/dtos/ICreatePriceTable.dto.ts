import type {
  IBulkCreationServiceItemCostPriceErrorDTO,
  IBulkCreationServiceItemPriceDTO,
  IBulkCreationServiceItemPriceErrorDTO
} from './IBulkCreationServiceItemPrice.dto';

export interface ICreatePriceTableDTO {
  title: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IBulkCreationPriceTable {
  fees: IBulkCreationServiceItemPriceDTO;
  costs: IBulkCreationServiceItemPriceDTO;
}

export interface IBulkCreationfeesAndCostsFormatterDTO {
  imported_quantity: number;
  not_imported_quantity: number;
  failed_imports:
    | IBulkCreationServiceItemPriceErrorDTO[]
    | IBulkCreationServiceItemCostPriceErrorDTO[];
}

export interface IBulkCreationPriceTableFormatterDTO {
  fees: IBulkCreationfeesAndCostsFormatterDTO;
  costs: IBulkCreationfeesAndCostsFormatterDTO;
}
