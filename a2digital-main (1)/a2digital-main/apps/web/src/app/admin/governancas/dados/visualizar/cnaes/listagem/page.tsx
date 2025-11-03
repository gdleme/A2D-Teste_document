import { notFound } from 'next/navigation';

import { GovernanceCNAES } from '@/app/admin/governancas/dados/visualizar/cnaes/listagem/cnaes';
import type { HistoryCnae } from '@/schemas/Governance';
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
    const historyCnae = await service.getFieldHistory(EHistoryCategories.CNAE, id, {
      created_at: 'desc'
    });

    return <GovernanceCNAES governance={governance} historyCnaes={historyCnae as HistoryCnae[]} />;
  } catch {
    return notFound();
  }
}
