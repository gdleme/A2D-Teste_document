import { notFound } from 'next/navigation';

import { GovernanceHistoryUpdate } from './update';

import { GovernanceService } from '@/services/GovernanceService';

interface PageProps {
  params: { id: string };
  searchParams: { option: string };
}

export default async function ({ params: { id }, searchParams }: PageProps) {
  const service = new GovernanceService();

  try {
    const governance = await service.getGovernanceDetails(id);

    return (
      <GovernanceHistoryUpdate governance={governance} option={searchParams.option ?? undefined} />
    );
  } catch {
    return notFound();
  }
}
