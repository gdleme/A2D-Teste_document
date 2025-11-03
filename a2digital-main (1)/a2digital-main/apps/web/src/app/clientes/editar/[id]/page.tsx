import { notFound } from 'next/navigation';
import React from 'react';

import { UpdateCustomer } from './update';

import { getUser } from '@/services';

interface Props {
  params: { id: string };
  searchParams: { opção: string };
}

export default async function ({ params, searchParams }: Props) {
  try {
    const user = await getUser(params.id, { includes: 'userProjects' });

    return <UpdateCustomer user={user} option={searchParams.opção ?? 'edição'} />;
  } catch {
    return notFound();
  }
}
