import type { CostDTO, FeesDTO } from './IImportPriceTable.dto';

export interface IBulkCreationServiceItemPriceErrorDTO {
  reason: string;
  data: FeesDTO;
}

export interface IBulkCreationServiceItemCostPriceErrorDTO {
  reason: string;
  data: CostDTO;
}

export interface IBulkCreationServiceItemPriceDTO {
  importedQuantity: number;
  notImportedQuantity: number;
  failedImports:
    | IBulkCreationServiceItemPriceErrorDTO[]
    | IBulkCreationServiceItemCostPriceErrorDTO[];
}
