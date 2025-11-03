'use client';

import './styles.css';
import { SearchIcon } from '@/components/Icon/Icons';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import { NewCard } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';
import { useSharedOrders } from './useSharedOrders';

export default function (props: { searchParams: { search: string } }) {
  const { columns, data, ...state } = useSharedOrders(props.searchParams.search || '');

  return (
    <div className="orders-container">
      <div className="orders-content">
        <NewCard>
          <NewTitle>Acompanhamento de pedidos</NewTitle>
          <NewDescription>
            Acompanhe a evolução dos pedidos de serviços junto a A2 Soluções inteligentes
          </NewDescription>
        </NewCard>

        <NewCard style={{ padding: 20 }}>
          <div className="orders-table-header">
            <div className="search">
              <input
                placeholder="Buscar"
                value={state.search}
                onChange={(event) => state.handleSearch(event.target.value)}
              />
              <SearchIcon />
            </div>
          </div>
          <ResponsiveTable
            columns={columns}
            rows={data}
            isLoading={state.isLoading}
            numberOfRows={10}
          />
        </NewCard>
      </div>
    </div>
  );
}
