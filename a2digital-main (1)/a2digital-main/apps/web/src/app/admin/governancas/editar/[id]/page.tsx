import { notFound } from 'next/navigation';

import { UpdateGovernance } from './update';

import { GovernanceService } from '@/services/GovernanceService';

export default async function ({ params }: { params: { id: string } }) {
  const service = new GovernanceService();

  try {
    const governance = await service.getGovernanceDetails(params['id']);

    return <UpdateGovernance governance={governance} />;
  } catch {
    return notFound();
  }
}
