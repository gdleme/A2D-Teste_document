import { getUser } from '@/services';
import { notFound } from 'next/navigation';
import { AdminUpdateCustomer } from './update';

interface Props {
  params: { id: string };
  searchParams: { opção: string };
}

export default async function ({ params, searchParams }: Props) {
  try {
    const user = await getUser(params.id);

    return <AdminUpdateCustomer user={user} option={searchParams.opção ?? 'edição'} />;
  } catch {
    return notFound();
  }
}
