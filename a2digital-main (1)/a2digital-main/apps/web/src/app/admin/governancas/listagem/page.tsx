'use client';

import { Box } from '@mui/material';

import * as Styled from './styles';
import { useListGovernance } from './useListGovernance';

import { DeleteModal, RenderConditional } from '@/components';
import { CheckIcon, NewIcon } from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { ConfirmIncludeDataModal } from '@/components/Modals/ConfirmIncludeDataModal';
import { CustomSpinner } from '@/components/Spinner';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { ROUTERS } from '@/schemas/Routes';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

import './styles.css';

export default function ListGovernances() {
  const { xl3, xl4, xl2 } = useMediaQuery();
  const { columns, governances, ...state } = useListGovernance();

  return (
    <NewContainerLayout style={{ paddingBottom: 40 }}>
      <NewCard>
        <NewTitle>Gestão de GOVERNANÇA SOCIETÁRIA</NewTitle>
        <NewDescription>
          Nesta área são relacionadas e criadas as governanças societárias.
        </NewDescription>
        <Styled.ContainerCountList>
          {state.totalGovernance} Governanças cadastradas
        </Styled.ContainerCountList>
      </NewCard>

      <NewCard style={{ padding: 20 }}>
        <Styled.CardHeader>
          <Box id="new-select-field">
            <Styled.ButtonDefault
              disabled={state.governanceIds.length === 0}
              onClick={state.handleDisabledGovernance}
            >
              {state.isLoadingUpdateGovernances ? <CustomSpinner /> : 'Ativar/Desativar'}
            </Styled.ButtonDefault>
          </Box>
          <Box id="new-select-field" sx={{ width: 260 }}>
            <Autocomplete
              options={state.legalNames}
              placeholder="Razão social"
              value={state.selectedLegalName}
              onChange={state.handleSelectedLegalName}
            />
          </Box>
          <Box id="new-select-field" sx={{ width: 260 }}>
            <Autocomplete
              options={state.companies}
              value={state.selectedCompany}
              placeholder="Cliente NetOffice"
              onChange={state.handleSelectedCompany}
            />
          </Box>
          <Box id="new-select-field" sx={{ width: 220 }}>
            <Autocomplete
              placeholder="CNPJ"
              options={state.cnpjs}
              onChange={(value) => state.setSearch(value)}
              value={
                state.search
                  ? { id: state.search?.id, title: cnpjFormatter(state.search?.title) }
                  : null
              }
            />
          </Box>

          <Styled.Button href={ROUTERS.GOVERNANCE.CREATE}>
            <NewIcon />
            Nova Governança
          </Styled.Button>

          <Styled.Button href={ROUTERS.GOVERNANCE.CREATE_BULK}>
            <NewIcon />
            Governança em massa
          </Styled.Button>
        </Styled.CardHeader>
        <ResponsiveTable
          columns={columns}
          numberOfRows={15}
          rows={governances}
          isLoading={state.isLoading}
          checkBoxStyle={{ marginRight: 10 }}
          onSelectionValue={state.governanceIds}
          onSelectionChange={state.setGovernanceIds}
        />
      </NewCard>

      <RenderConditional conditional={state.modalPosition !== null}>
        <div
          ref={state.refOption}
          className="container-menu-include"
          style={{
            left: state.modalPosition
              ? state.modalPosition.left - (xl2 ? 190 : xl3 ? 300 : xl4 ? 390 : 190)
              : 0,
            top: state.modalPosition?.top
          }}
        >
          <ul>
            {state.governanceIncludeOptions.map((item) => (
              <li key={item.id} onClick={() => state.toggleSelect(item)}>
                <RenderConditional
                  conditional={state.selectOptions.some((option) => item.id === option.id)}
                >
                  <CheckIcon />
                </RenderConditional>
                <RenderConditional
                  conditional={!state.selectOptions.some((option) => item.id === option.id)}
                >
                  <div style={{ width: 16 }} />
                </RenderConditional>
                <p>{item.title}</p>
              </li>
            ))}
            <RenderConditional conditional={state.option === 'INCLUDE'}>
              <button onClick={state.handleSelectSubmit}>
                <p>CRIAR FORMULÁRIO</p>
              </button>
            </RenderConditional>
          </ul>
        </div>
      </RenderConditional>

      <DeleteModal
        type="governance"
        onSubmit={state.handleDelete}
        loading={state.isLoadingDelete}
        name={state.governance?.legal_name}
        open={state.isDeleteConfirmationModalOpen}
        onCancel={() => state.setDeleteConfirmationModalOpen(false)}
      />

      <ConfirmIncludeDataModal
        isLoading={state.isLoadingCreateStateRegistration}
        open={state.showConfirmCreateStateRegistrationModal}
        onSubmit={state.handleCreateStateRegistrationSubmit}
        onClose={() => state.setShowConfirmCreateStateRegistrationModal(false)}
        title="A inclusão da Inscrição Estadual (I.E) pode gerar custos associados. Por favor, confirme se deseja prosseguir com a ação."
      />
    </NewContainerLayout>
  );
}
