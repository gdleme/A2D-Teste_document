'use client';

import { useListGovernanceStateRegistration } from './useListGovernanceStateRegistration';

import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { ConfirmIncludeDataModal } from '@/components/Modals/ConfirmIncludeDataModal';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { ContainerCountList, NewDescription, NewTitle } from '@/components/ui/Title';
import './styles.css';

export default function () {
  const { data, columns, isLoading, companies, cnpjs, legalNames, options, ...state } =
    useListGovernanceStateRegistration();

  return (
    <NewContainerLayout>
      <NewCard>
        <NewTitle>Gestão de Integração de Inscrição Estadual</NewTitle>
        <NewDescription>
          Nesta área são relacionadas as governanças societárias e geridas a integração com dados da
          Inscrição estadual.
        </NewDescription>
        <ContainerCountList>{state.total} Governanças cadastradas</ContainerCountList>
      </NewCard>

      <NewCard style={{ padding: 20 }}>
        <div className="list-governance-state-registration-table-header">
          <button className="button">Habilitar /Desabilitar Integração</button>

          <div className="companies">
            <Autocomplete
              options={companies}
              value={state.filters.company}
              placeholder="Cliente NetOffice"
              onChange={(value) => state.handleChange('company', value)}
            />
          </div>

          <div className="legal-names">
            <Autocomplete
              options={legalNames}
              placeholder="Razão Social"
              value={state.filters.title}
              onChange={(value) => state.handleChange('title', value)}
            />
          </div>

          <div className="cnpjs">
            <Autocomplete
              options={cnpjs}
              placeholder="CNPJ"
              value={state.filters.cnpj}
              onChange={(value) => state.handleChange('cnpj', value)}
            />
          </div>

          <div className="status">
            <Autocomplete
              options={options}
              placeholder="Integração"
              value={state.filters.status}
              onChange={(value) => state.handleChange('status', value)}
            />
          </div>
        </div>
        <ResponsiveTable
          rows={data}
          columns={columns}
          numberOfRows={15}
          isLoading={isLoading}
          onSelectionValue={state.selectedIds}
          onSelectionChange={state.setSelectedIds}
        />
      </NewCard>

      <ConfirmIncludeDataModal
        onSubmit={state.handleCreateSubmit}
        isLoading={state.isLoadingCreateStateRegistration}
        open={state.showConfirmCreateStateRegistrationModal}
        onClose={() => state.setShowConfirmCreateStateRegistrationModal(false)}
        title="A inclusão da Inscrição Estadual (I.E) pode gerar custos associados. Por favor, confirme se deseja prosseguir com a ação."
      />

      <ConfirmIncludeDataModal
        onSubmit={state.handleUpdateSubmit}
        isLoading={state.isLoadingUpdateStateRegistration}
        open={state.showConfirmUpdateStateRegistrationModal}
        onClose={() => state.setShowConfirmUpdateStateRegistrationModal(false)}
        title="A atualização da Inscrição Estadual (I.E) pode gerar custos associados. Por favor, confirme se deseja prosseguir com a ação."
      />
    </NewContainerLayout>
  );
}
