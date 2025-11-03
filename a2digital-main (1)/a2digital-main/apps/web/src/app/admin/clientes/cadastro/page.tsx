import { getCompanies } from '@/services';
import { notFound } from 'next/navigation';
import React from 'react';
import { AdminCreateCustomer } from './create';

export default async function () {
  try {
    const companies = await getCompanies();

    return <AdminCreateCustomer companies={companies} />;
  } catch {
    return notFound();
  }
}
