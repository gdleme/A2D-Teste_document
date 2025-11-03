import { notFound } from 'next/navigation';

import { GovernanceMunicipalRegistration } from '@/app/admin/governancas/dados/visualizar/inscricao-municipal/listagem/municipal-registration';
import type { HistoryMunicipalRegistration } from '@/schemas/Governance';
import { EHistoryCategories, GovernanceService } from '@/services/GovernanceService';

export default async function ({ searchParams }: { searchParams: { id: string } }) {
  const { id } = searchParams;

  const service = new GovernanceService();

  try {
    const governance = await service.getGovernance(searchParams.id);

    const historyMunicipalRegistrations = await service.getFieldHistory(
      EHistoryCategories.MUNICIPAL_REGISTRATION,
      id,
      {
        sort_by: 'createdAt',
        order_by: 'desc'
      }
    );

    return (
      <GovernanceMunicipalRegistration
        governance={governance}
        historyMunicipalRegistrations={
          historyMunicipalRegistrations as HistoryMunicipalRegistration[]
        }
      />
    );
  } catch {
    return notFound();
  }
}
