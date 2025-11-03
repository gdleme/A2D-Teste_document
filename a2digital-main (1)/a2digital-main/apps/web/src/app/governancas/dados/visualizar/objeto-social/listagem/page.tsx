import { notFound } from 'next/navigation';

import { GovernanceHistoryPurposes } from '@/app/admin/governancas/dados/visualizar/objeto-social/listagem/purpose';
import type { HistoryPurpose } from '@/schemas/Governance';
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
    const historyPurposes = await service.getFieldHistory(EHistoryCategories.PURPOSE, id, {
      created_at: 'desc'
    });

    return (
      <GovernanceHistoryPurposes
        governance={governance}
        historyPurposes={historyPurposes as HistoryPurpose[]}
      />
    );
  } catch {
    return notFound();
  }
}
