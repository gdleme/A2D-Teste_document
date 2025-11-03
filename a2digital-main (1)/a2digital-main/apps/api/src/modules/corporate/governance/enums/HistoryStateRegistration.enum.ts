import { StateRegistrationStatus } from 'database';

export const HistoryStateRegistrationStatusMap = {
  Ativo: StateRegistrationStatus.ACTIVE,
  Inativo: StateRegistrationStatus.INACTIVE,
  Baixado: StateRegistrationStatus.DOWNLOADED
};
