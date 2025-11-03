import { notFound } from 'next/navigation';

import { GovernanceNireAndCompanyType } from '@/app/admin/governancas/dados/visualizar/tipo-juridico/listagem/types';
import type { HistoryNireAndCompanyType } from '@/schemas/Governance';
import { EHistoryCategories, GovernanceService } from '@/services/GovernanceService';

interface Props {
  readonly searchParams: {
    id: string;
  };
}

export default async function ({ searchParams }: Props) {
  const { id } = searchParams;
  const service = new GovernanceService();

  try {
    const governance = await service.getGovernance(id);
    const historyNireAndCompanyTypes = await service.getFieldHistory(
      EHistoryCategories.COMPANY_TYPE_AND_NIRE,
      id,
      { created_at: 'desc' }
    );

    return (
      <GovernanceNireAndCompanyType
        governance={governance}
        historyNireAndCompanyTypes={historyNireAndCompanyTypes as HistoryNireAndCompanyType[]}
      />
    );
  } catch {
    return notFound();
  }
}
