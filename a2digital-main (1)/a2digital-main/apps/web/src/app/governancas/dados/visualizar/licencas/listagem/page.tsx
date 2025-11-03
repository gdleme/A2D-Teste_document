import { notFound } from 'next/navigation';

import { GovernanceHistoryLicenses } from '@/app/admin/governancas/dados/visualizar/licencas/listagem/listagem';
import { GovernanceService } from '@/services/GovernanceService';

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

    return <GovernanceHistoryLicenses governance={governance} />;
  } catch {
    return notFound();
  }
}
