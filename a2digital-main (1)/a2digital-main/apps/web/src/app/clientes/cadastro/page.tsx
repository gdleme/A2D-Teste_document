import { CreateCustomer } from '@/app/clientes/cadastro/create';
import { getUser } from '@/services';
import { notFound } from 'next/navigation';
import React from 'react';

export default async function () {
  try {
    const user = await getUser('me');

    return <CreateCustomer user={user} />;
  } catch {
    return notFound();
  }
}
