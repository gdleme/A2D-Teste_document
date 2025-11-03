import { BulkCreateCustomer } from '@/app/clientes/cadastro-em-massa/bulk';
import { getUser } from '@/services';
import { notFound } from 'next/navigation';

interface Props {
  searchParams: { option: string };
}

export default async function ({ searchParams }: Props) {
  try {
    const user = await getUser('me');

    return <BulkCreateCustomer user={user} option={searchParams.option ?? 'cliente'} />;
  } catch {
    return notFound();
  }
}
