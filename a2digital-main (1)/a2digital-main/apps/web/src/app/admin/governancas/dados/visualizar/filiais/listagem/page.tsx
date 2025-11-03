import { notFound } from 'next/navigation';

import { GovernanceBranches } from '@/app/admin/governancas/dados/visualizar/filiais/listagem/branches';
import type { HistoryBranch } from '@/schemas/Governance';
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
    const historyBranches = await service.getFieldHistory(EHistoryCategories.BRANCH, id, {
      created_at: 'desc'
    });

    return (
      <GovernanceBranches
        governance={governance}
        historyBranches={historyBranches as HistoryBranch[]}
      />
    );
  } catch {
    return notFound();
  }
}
