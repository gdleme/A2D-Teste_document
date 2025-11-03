'use client';
import { Suspense } from 'react';

import { CustomerOrders } from '@/app/pedidos/listagem/orders';

export default function () {
  return (
    <Suspense>
      <CustomerOrders type="ADMIN" />
    </Suspense>
  );
}
