import { notFound } from 'next/navigation';

import { GovernanceShareCapitals } from '@/app/admin/governancas/dados/visualizar/capital-social/listagem/capitals';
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

    return <GovernanceShareCapitals governance={governance} />;
  } catch {
    return notFound();
  }
}
