'use client';

import { RenderConditional } from '@/components';
import { BackIcon } from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { ConfirmLicenseTypeModal } from '@/components/Modals/ConfirmModal';
import { CustomSpinner } from '@/components/Spinner';
import { Sidebar } from '@/components/side-bar';
import type { Institution } from '@/schemas/Institution';
import type { LicenseType } from '@/schemas/LicenseType';
import { Box } from '@mui/material';
import { useRouter } from 'next/navigation';
import '../../styles.css';
import * as Styled from './styles';
import { useUpdateLicense } from './useUpdateLicense';

export function UpdateLicense({
  institutions,
  licenseType
}: { institutions: Institution[]; licenseType: LicenseType }) {
  const router = useRouter();
  const state = useUpdateLicense(licenseType);

  return (
    <Styled.Container>
      <Sidebar />
      <Styled.Content>
        <Styled.Card>
          <BackIcon
            style={{ margin: '20px 0 10px 0', cursor: 'pointer' }}
            onClick={() => router.back()}
          />
          <Styled.Title>EDIÇÂO - Licença para Gestão de licenciamento</Styled.Title>
          <Styled.Description>
            Cadastre licenças para que sejam visualizadas na governança
          </Styled.Description>
        </Styled.Card>

        {/* <Styled.Card pl="20px">
          <Styled.Label>Código da licença no Menu de Serviços</Styled.Label>
          <div className="container-select-input">
            <Autocomplete placeholder="Código" options={[]} value={null} onChange={() => {}} />
          </div>
        </Styled.Card> */}

        <Styled.Card pl="20px">
          <Styled.Label>Nome da licença</Styled.Label>
          <Styled.TextInput
            value={state.form.title}
            placeholder="NOME DA  LICENÇA"
            onChange={(event) => state.handleOnChange('title', event.target.value)}
          />
        </Styled.Card>

        <Styled.Card pl="20px">
          <Styled.Label>Fase</Styled.Label>
          <Styled.TextInput
            value={state.form.phase}
            placeholder="NOME DA  FASE"
            onChange={(event) => state.handleOnChange('phase', event.target.value)}
          />
        </Styled.Card>

        <Styled.Card pl="20px">
          <Styled.Label>Órgão responsável pelo licenciamento</Styled.Label>
          <Box display="flex" flexDirection="row" gap={2} flexWrap="wrap">
            <div className="container-select-input">
              <Autocomplete
                options={institutions}
                placeholder="NOME DO ÓRGÃO"
                value={state.form.institution}
                onChange={(value) => state.handleOnChange('institution', value)}
              />
            </div>
            <RenderConditional conditional={state.form.institution?.id === 'other'}>
              <div className="container-select-input">
                <Styled.TextInput
                  placeholder="INCLUA O NOVO ÓRGÂO"
                  value={state.form.institutionTitle}
                  onChange={(event) => state.handleOnChange('institutionTitle', event.target.value)}
                />
              </div>
            </RenderConditional>
          </Box>
        </Styled.Card>

        <Styled.Card pl="20px">
          <Styled.Label>Enviar notificação - prazo em dias antes da expiração</Styled.Label>
          <Styled.Select>
            <Styled.SelectItem onClick={() => state.handleOnChange('days', 140)}>
              <Styled.SelectItemCheckbox
                $selected={state.form.daysBeforeNotification.includes(140)}
              >
                <RenderConditional conditional={state.form.daysBeforeNotification.includes(140)}>
                  <Styled.Checked />
                </RenderConditional>
              </Styled.SelectItemCheckbox>
              <Styled.SelectItemTitle>140 dias.</Styled.SelectItemTitle>
            </Styled.SelectItem>

            <Styled.SelectItem onClick={() => state.handleOnChange('days', 90)}>
              <Styled.SelectItemCheckbox $selected={state.form.daysBeforeNotification.includes(90)}>
                <RenderConditional conditional={state.form.daysBeforeNotification.includes(90)}>
                  <Styled.Checked />
                </RenderConditional>
              </Styled.SelectItemCheckbox>
              <Styled.SelectItemTitle>90 dias.</Styled.SelectItemTitle>
            </Styled.SelectItem>

            <Styled.SelectItem onClick={() => state.handleOnChange('days', 60)}>
              <Styled.SelectItemCheckbox $selected={state.form.daysBeforeNotification.includes(60)}>
                <RenderConditional conditional={state.form.daysBeforeNotification.includes(60)}>
                  <Styled.Checked />
                </RenderConditional>
              </Styled.SelectItemCheckbox>
              <Styled.SelectItemTitle>60 dias.</Styled.SelectItemTitle>
            </Styled.SelectItem>

            <Styled.SelectItem onClick={() => state.handleOnChange('days', 30)}>
              <Styled.SelectItemCheckbox $selected={state.form.daysBeforeNotification.includes(30)}>
                <RenderConditional conditional={state.form.daysBeforeNotification.includes(30)}>
                  <Styled.Checked />
                </RenderConditional>
              </Styled.SelectItemCheckbox>
              <Styled.SelectItemTitle>30 dias.</Styled.SelectItemTitle>
            </Styled.SelectItem>

            <Styled.SelectItem>
              <Styled.SelectItemCheckbox
                $selected={state.form.daysBeforeNotification.includes(0)}
                onClick={() => state.handleOnChange('days', 0)}
              >
                <RenderConditional conditional={state.form.daysBeforeNotification.includes(0)}>
                  <Styled.Checked />
                </RenderConditional>
              </Styled.SelectItemCheckbox>
              <Styled.TextInput
                placeholder="00"
                value={state.customDays}
                style={{ width: 35, padding: 5, textAlign: 'center' }}
                disabled={!state.form.daysBeforeNotification.includes(0)}
                onChange={(event) =>
                  state.setCustomDays(Number(event.target.value.replace(/\D/g, '')))
                }
              />
              <Styled.SelectItemTitle>informe a quantidade em dias</Styled.SelectItemTitle>
            </Styled.SelectItem>
          </Styled.Select>
        </Styled.Card>

        <Styled.Card pl="20px">
          <Styled.ButtonGroup>
            <Styled.Button
              type="submit"
              onClick={() => (!state.isLoading ? state.handleSubmit() : null)}
              $variant="primary"
              style={{ minWidth: 100 }}
              disabled={!state.disabled}
            >
              {state.isLoading ? <CustomSpinner /> : 'Salvar'}
            </Styled.Button>
            <Styled.Button
              type="button"
              $variant="secondary"
              onClick={() => state.setShowDeleteModal(true)}
            >
              Excluir
            </Styled.Button>
            <Styled.Button type="button" $variant="secondary" onClick={() => router.back()}>
              Cancelar
            </Styled.Button>
          </Styled.ButtonGroup>
        </Styled.Card>
      </Styled.Content>

      <ConfirmLicenseTypeModal
        open={state.showDeleteModal}
        onSubmit={state.handleDelete}
        isLoading={state.isLoadingDeleted}
        onClose={() => state.setShowDeleteModal(false)}
      />
    </Styled.Container>
  );
}
