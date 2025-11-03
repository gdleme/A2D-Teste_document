'use client';

import { useListGovernances } from '@/app/governancas/listagem/useListGovernances';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';
import './styles.css';
import { useUser } from '@/hooks/useUser';

export function ListGovernances() {
  const { columns, states, cities, cnpjs, governances, isLoading, governanceParents, ...state } =
    useListGovernances();

  return (
    <NewContainerLayout>
      <NewCard>
        <NewTitle>Governança Societária</NewTitle>
        <NewDescription>
          Nesta área são relacionadas e incluídas as licenças que farão parte da governança dos
          Clientes
        </NewDescription>
        <div className="count">{governances.length} Governanças cadastradas</div>
      </NewCard>

      <NewCard style={{ padding: 20 }}>
        <div className="header-table">
          <p>Governanças</p>
          <div className="cnpj">
            <Autocomplete
              placeholder="CNPJ da Matriz"
              options={governanceParents}
              value={state.governanceParent}
              onChange={state.handleChangeGovernanceParent}
            />
          </div>

          <div className="cnpj">
            <Autocomplete
              options={cnpjs}
              value={state.cnpj}
              placeholder="CNPJ"
              onChange={state.handleChangeCNPJ}
            />
          </div>

          <div className="state">
            <Autocomplete
              placeholder="UF"
              options={states}
              value={state.uf}
              onChange={state.handleChangeState}
            />
          </div>

          <div className="city">
            <Autocomplete
              placeholder="Cidade"
              disabled={!state.uf?.id}
              options={cities}
              value={state.city}
              onChange={state.handleChangeCity}
            />
          </div>
          <button className="btn-export" onClick={state.handleExportTable}>
            Exportar
          </button>
        </div>
        <ResponsiveTable
          columns={columns}
          numberOfRows={15}
          rows={governances}
          isLoading={isLoading}
          onSelectionChange={state.setSelected}
        />
      </NewCard>
    </NewContainerLayout>
  );
}
