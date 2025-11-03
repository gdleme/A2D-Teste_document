import { notFound } from 'next/navigation';

import { AdminCoworkerDashboard } from './components/AdminCoworkerDashboard';
import { AdminDashboard } from './components/AdminDashboard';

import { getUser } from '@/services';

export default async function () {
  try {
    const user = await getUser('me');

    return user.role === 'ADMIN' ? <AdminDashboard /> : <AdminCoworkerDashboard />;
  } catch {
    return notFound();
  }
}
