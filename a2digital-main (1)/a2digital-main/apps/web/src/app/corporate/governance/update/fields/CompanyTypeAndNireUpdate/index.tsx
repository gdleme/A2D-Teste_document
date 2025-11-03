import { useCompanyTypeAndNireUpdate } from './useCompanyTypeAndNireUpdate';

import { GovernanceDatePicker } from '@/app/admin/governancas/components/GovernanceDatePicker';
import { GovernanceIncludeUpdateFooter } from '@/app/admin/governancas/components/GovernanceIncludeFooter';
import { GovernanceIncludeHeader } from '@/app/admin/governancas/components/GovernanceIncludeHeader';
import { GovernanceIncludeInputs } from '@/app/admin/governancas/components/GovernanceIncludeInputs';
import { GovernanceTextField } from '@/app/admin/governancas/components/GovernanceInputField';
import { RenderConditional } from '@/components';
import { ConfirmGovernanceUpdateModal } from '@/components/Modals/ConfirmModal';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import { NewCard } from '@/components/ui/ContainerLayout';
import { EGovernanceCategories } from '@/services/GovernanceService';

export function CompanyTypeAndNireUpdate({
  governanceId,
  cnpj
}: { governanceId: string; cnpj: string }) {
  const { columns, data, ...state } = useCompanyTypeAndNireUpdate(governanceId, cnpj);

  return (
    <>
      <NewCard style={{ padding: 20 }}>
        <ResponsiveTable
          columns={columns}
          rows={data}
          numberOfRows={5}
          isLoading={state.tableIsLoading}
          onSelectionChange={(value) => state.handleSelected(value[0])}
        />
      </NewCard>

      <RenderConditional conditional={!!state.historyNireAndCompanyType.id}>
        <NewCard style={{ padding: 20 }}>
          <GovernanceIncludeHeader onClose={state.handleClear}>
            Tipo Jurídico e Nire
          </GovernanceIncludeHeader>

          <GovernanceIncludeInputs>
            <GovernanceDatePicker
              disabled={true}
              onChange={() => {}}
              label="Data da registro"
              value={new Date(state.historyNireAndCompanyType.created_at)}
            />
            <GovernanceTextField
              height={40}
              disabled={true}
              label="Responsável"
              onChange={() => {}}
              containerStyles={{ flex: 1.5 }}
              containerClassName="governance-text-field"
              value={state.historyNireAndCompanyType.created_by_user?.name}
            />
          </GovernanceIncludeInputs>

          <RenderConditional conditional={!!state.historyNireAndCompanyType?.edited_by_user?.id}>
            <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
              <GovernanceDatePicker
                disabled={true}
                onChange={() => {}}
                label="Data da edição"
                value={new Date(state.historyNireAndCompanyType.edited_at)}
              />
              <GovernanceTextField
                height={40}
                disabled={true}
                label="Responsável"
                onChange={() => {}}
                containerStyles={{ flex: 1.5 }}
                containerClassName="governance-text-field"
                value={state.historyNireAndCompanyType.edited_by_user?.name}
              />
            </GovernanceIncludeInputs>
          </RenderConditional>

          <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
            <GovernanceDatePicker
              label="Data da operação"
              value={new Date(state.historyNireAndCompanyType.operated_at)}
              onChange={(operatedAt) => state.handleChange('operated_at', operatedAt)}
            />
            <GovernanceTextField
              height={40}
              label="Tipo Jurídico"
              containerStyles={{ flex: 1 }}
              containerClassName="governance-text-field"
              value={state.historyNireAndCompanyType.company_type}
              onChange={(event) => state.handleChange('company_type', event.target.value)}
            />
            <GovernanceTextField
              height={40}
              label="NIRE"
              containerStyles={{ flex: 1 }}
              containerClassName="governance-text-field"
              value={state.historyNireAndCompanyType.nire}
              onChange={(event) => state.handleChange('nire', event.target.value)}
            />
          </GovernanceIncludeInputs>

          <GovernanceIncludeUpdateFooter
            cnpj={cnpj}
            disabled={state.disabled()}
            onClick={() => state.setShowModal(true)}
            historyId={state.historyNireAndCompanyType.id}
            category={EGovernanceCategories.JURIDICAL_NATURE}
            queryKey={['nire-company-type', 'governance', governanceId]}
            documents={
              state.historyNireAndCompanyType.document
                ? [state.historyNireAndCompanyType.document]
                : []
            }
          />

          <ConfirmGovernanceUpdateModal
            open={state.showModal}
            isLoading={state.isLoading}
            onSubmit={state.handleSubmit}
            onClose={() => state.setShowModal(false)}
            value="Confirma a edição no registro de governança ?"
          />
        </NewCard>
      </RenderConditional>
    </>
  );
}
