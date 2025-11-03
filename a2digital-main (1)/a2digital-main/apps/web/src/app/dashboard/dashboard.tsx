'use client';

import { CustomerDashboardComponent } from './components/CustomerDashboard';

import { NewContainerLayout } from '@/components/ui/ContainerLayout';
import type { CustomerDashboard as CustomerDashboardProps } from '@/schemas/Dashboard';

import './styles.css';

export function CustomerDashboard({ dashboard }: { dashboard: CustomerDashboardProps }) {
  return (
    <NewContainerLayout>
      <CustomerDashboardComponent type="CUSTOMER" dashboard={dashboard} />
    </NewContainerLayout>
  );
}
