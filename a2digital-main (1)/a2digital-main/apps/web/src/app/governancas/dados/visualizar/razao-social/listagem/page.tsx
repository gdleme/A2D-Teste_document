import { notFound } from 'next/navigation';

import { GovernanceLegalNames } from '@/app/admin/governancas/dados/visualizar/razao-social/listagem/names';
import type { HistoryLegalName } from '@/schemas/Governance';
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
    const historyLegalNames = await service.getFieldHistory(EHistoryCategories.LEGAL_NAME, id, {
      created_at: 'desc'
    });

    return (
      <GovernanceLegalNames
        governance={governance}
        historyLegalNames={historyLegalNames as HistoryLegalName[]}
      />
    );
  } catch {
    return notFound();
  }
}
