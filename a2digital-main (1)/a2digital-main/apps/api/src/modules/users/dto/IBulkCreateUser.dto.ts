export interface IBulkCreateUserErrorDTO {
  email: string;
  reason: string;
}

export interface IBulkCreateUserDTO {
  usersSuccess: string[];
  importedQuantity: number;
  notImportedQuantity: number;
  failedImports: IBulkCreateUserErrorDTO[];
}

export interface ICreateManyResponse {
  count: number;
}

export interface IBulkCreateUserFormatterDTO {
  users_success: string[];
  imported_quantity: number;
  not_imported_quantity: number;
  failed_imports: IBulkCreateUserErrorDTO[];
}
