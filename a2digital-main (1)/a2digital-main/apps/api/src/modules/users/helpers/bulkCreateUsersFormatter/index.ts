import type {
  IBulkCreateUserDTO,
  IBulkCreateUserFormatterDTO
} from '../../dto/IBulkCreateUser.dto';

export class BulkCreateUserFormatter {
  handle(bulkCreateUser: IBulkCreateUserDTO): IBulkCreateUserFormatterDTO {
    return {
      imported_quantity: bulkCreateUser.importedQuantity,
      not_imported_quantity: bulkCreateUser.notImportedQuantity,
      failed_imports: bulkCreateUser.failedImports,
      users_success: bulkCreateUser.usersSuccess
    };
  }
}
