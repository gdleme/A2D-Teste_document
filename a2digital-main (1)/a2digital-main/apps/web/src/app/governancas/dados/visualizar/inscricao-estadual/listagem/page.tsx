import { notFound } from 'next/navigation';

import { GovernanceStateRegistration } from '@/app/admin/governancas/dados/visualizar/inscricao-estadual/listagem/state-registration';
import type { HistoryStateRegistration } from '@/schemas/Governance';
import { EHistoryCategories, GovernanceService } from '@/services/GovernanceService';

export default async function ({ searchParams }: { searchParams: { id: string } }) {
  const { id } = searchParams;

  const service = new GovernanceService();

  try {
    const governance = await service.getGovernance(id);
    const historyStateRegistration = await service.getFieldHistory(
      EHistoryCategories.STATE_REGISTRATION,
      id,
      { created_at: 'desc' }
    );

    return (
      <GovernanceStateRegistration
        governance={governance}
        historyStateRegistration={historyStateRegistration as HistoryStateRegistration[]}
      />
    );
  } catch {
    return notFound();
  }
}
