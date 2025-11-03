import { notFound } from 'next/navigation';

import { ViewGovernanceById } from '@/app/admin/governancas/visualizar/[id]/view';
import { GovernanceService } from '@/services/GovernanceService';

export default async function ({ params }: { params: { id: string } }) {
  const service = new GovernanceService();

  try {
    const governance = await service.getGovernanceDetails(params['id']);

    return <ViewGovernanceById governance={governance} />;
  } catch {
    return notFound();
  }
}
