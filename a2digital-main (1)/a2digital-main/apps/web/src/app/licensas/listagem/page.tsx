'use client';

import { GovernanceHeader } from '@/app/admin/governancas/components/GovernanceHeader';
import { useListHistoryLicenses } from '@/app/licensas/listagem/useListHistoryLicenses';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { ContainerCountList, NewDescription, NewTitle } from '@/components/ui/Title';
import './styles.css';

export default function ListLicenses({ searchParams }: { searchParams: object }) {
  const { setSearchCNPJ, searchCNPJ, data, columns, historyGovernanceLicense, ...state } =
    useListHistoryLicenses(searchParams);

  return (
    <NewContainerLayout>
      <NewCard>
        <NewTitle>Governança Societária - Licenças e Alvarás</NewTitle>
        <NewDescription>
          Nesta área pode visualizar e fazer download de documentos disponiveis.
        </NewDescription>

        <ContainerCountList>
          {historyGovernanceLicense.length} licenças e alvarás cadastrados
        </ContainerCountList>
      </NewCard>

      <NewCard>
        <GovernanceHeader
          hasHistory={true}
          title="Licenças e Alvarás"
          showExportModal={state.showExportModal}
          handleExporTable={state.handleExporTable}
          setShowExportModal={state.setShowExportModal}
          prependComponent={
            <div className="prepend-component">
              <div className="cnpjs">
                <Autocomplete
                  placeholder="CNPJ"
                  value={searchCNPJ}
                  options={state.cnpjs}
                  onChange={(value) => state.handleChange('cnpj', value)}
                />
              </div>
              <div className="cnpjs">
                <Autocomplete
                  placeholder="CNPJ Matriz"
                  value={state.governanceParentCNPJ}
                  options={state.governanceParentCnpjs}
                  onChange={(value) => state.handleChange('governanceParentCNPJ', value)}
                />
              </div>
              <div className="status">
                <Autocomplete
                  placeholder="Status"
                  options={state.status}
                  value={state.searchStatus}
                  onChange={(value) => state.handleChange('status', value)}
                />
              </div>
              <div className="cities">
                <Autocomplete
                  placeholder="Cidade/UF"
                  value={state.cityAndState}
                  options={state.citiesAndStates}
                  onChange={(value) => state.handleChange('cityAndState', value)}
                />
              </div>
            </div>
          }
        />
        <ResponsiveTable
          rows={data}
          numberOfRows={15}
          columns={columns}
          checkBoxStyle={{ marginRight: 10 }}
          onSelectionChange={state.setSelectedRows}
          isLoading={state.isLoadingHistoryGovernanceLicense}
        />
      </NewCard>
    </NewContainerLayout>
  );
}
