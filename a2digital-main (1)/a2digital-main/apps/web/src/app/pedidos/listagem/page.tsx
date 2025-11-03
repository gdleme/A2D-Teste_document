import { CustomerOrders } from './orders';

interface Props {
  searchParams: { companyId?: string | string[] };
}
export default function ({ searchParams }: Props) {
  return <CustomerOrders type="CUSTOMER" companyId={searchParams.companyId} />;
}
