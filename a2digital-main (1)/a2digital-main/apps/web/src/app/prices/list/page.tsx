import { withRoleAuthorization } from '@/hooks/withRoleAuthorization';
import type { IListPriceTables } from '@/schemas/PriceTable';
import { getPriceTables } from '@/services/priceTableService';
import { ListPricesClient } from './prices';

async function ListPricesServer() {
  try {
    const priceTables = await getPriceTables();

    return <ListPricesClient priceTables={priceTables} />;
  } catch {
    return <ListPricesClient priceTables={{} as IListPriceTables} />;
  }
}

export default withRoleAuthorization(ListPricesServer, 'A2');
