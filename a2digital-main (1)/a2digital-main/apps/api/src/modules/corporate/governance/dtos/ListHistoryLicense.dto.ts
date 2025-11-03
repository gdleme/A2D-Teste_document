import type {
  Document,
  Governance,
  HistoryGovernanceLicense,
  HistoryGovernanceLicenseDocument,
  Institution,
  License,
  User
} from 'database';
import type { City } from '../../../addresses/entities/City.entity';

export type ListHistoryLicense = HistoryGovernanceLicense & {
  createdByUser?: User;
  editedByUser?: User;
  license?: License & { institution?: Institution };
  documents?: Array<HistoryGovernanceLicenseDocument & { document: Document }>;
  governance?: Governance & { city: Partial<City>; governanceParent: Partial<Governance> };
};
