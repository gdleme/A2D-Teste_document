export interface IBulkCreateUserErrorDTO {
  email: string;
  reason: string;
}

export interface IBulkCreateUserDTO {
  importedQuantity: number;
  notImportedQuantity: number;
  failedImports: IBulkCreateUserErrorDTO[];
}

export interface ICreateManyResponse {
  count: number;
}

export interface IBulkCreateUserFormatterDTO {
  imported_quantity: number;
  not_imported_quantity: number;
  failed_imports: IBulkCreateUserErrorDTO[];
}
