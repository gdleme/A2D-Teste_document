import { notFound } from 'next/navigation';

import { GovernanceAddresses } from '@/app/admin/governancas/dados/visualizar/enderecos/listagem/addresses';
import type { HistoryAddress } from '@/schemas/Governance';
import { EHistoryCategories, GovernanceService } from '@/services/GovernanceService';

export default async function ({ searchParams }: { searchParams: { id: string } }) {
  const { id } = searchParams;
  const service = new GovernanceService();

  try {
    const governance = await service.getGovernance(id);
    const historyAddress = await service.getFieldHistory(EHistoryCategories.ADDRESS, id, {
      created_at: 'desc'
    });

    return (
      <GovernanceAddresses
        governance={governance}
        historyAddress={historyAddress as HistoryAddress[]}
      />
    );
  } catch {
    return notFound();
  }
}
