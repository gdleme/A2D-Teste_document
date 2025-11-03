import { notFound } from 'next/navigation';

import { CustomerDashboard } from '@/app/dashboard/dashboard';
import { getCustomerDashboard } from '@/services/dashboardService';

export default async function () {
  try {
    const dashboard = await getCustomerDashboard({});

    return <CustomerDashboard dashboard={dashboard} />;
  } catch {
    return notFound();
  }
}
