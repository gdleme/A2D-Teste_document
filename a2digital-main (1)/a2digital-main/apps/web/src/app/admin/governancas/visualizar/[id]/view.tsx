'use client';

import { Close } from '@mui/icons-material';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react';

import * as Styled from './styles';

import {
  GovernanceTextAreaField,
  GovernanceTextField
} from '@/app/admin/governancas/components/GovernanceInputField';
import { PDFBuilder } from '@/app/admin/governancas/components/PDFBuilder';
import { useViewGovernanceById } from '@/app/admin/governancas/visualizar/[id]/useViewGovernanceById';
import { Button, RenderConditional } from '@/components';
import { AnchorIcon, ArrowDropDownIcon, BackIcon } from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { Spinner } from '@/components/Spinner/styles';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { ContainerCountList, NewDescription, NewTitle } from '@/components/ui/Title';
import { useUser } from '@/hooks/useUser';
import { type Governance, HistoryStateRegistrationStatusPT } from '@/schemas/Governance';
import { ROUTERS } from '@/schemas/Routes';
import { dateFormatted } from '@/utils';
import { cepFormatter } from '@/utils/cepFormatter';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

export function ViewGovernanceById({ governance: initialValue }: { governance: Governance }) {
  const router = useRouter();
  const { user } = useUser();

  const hasAccess = user?.type === 'A2';
  const {
    governances,
    governance,
    isLoading,
    selectedGovernance,
    handleSubmit,
    showPdf,
    ...state
  } = useViewGovernanceById(initialValue);

  return (
    <NewContainerLayout>
      <RenderConditional conditional={isLoading}>
        <Styled.ContainerSpinner>
          <Spinner
            style={{ borderTopColor: 'var(--primary)', width: 50, height: 50, borderWidth: 10 }}
          />
        </Styled.ContainerSpinner>
      </RenderConditional>

      <NewCard>
        <BackIcon
          style={{ margin: '20px 0 10px 0', cursor: 'pointer' }}
          onClick={() => router.back()}
        />
        <NewTitle>Governança Societária</NewTitle>
        <NewDescription>
          Veja aqui todos os dados relacionados à empresa. Clique nos títulos em destaque para para
          ver o histórico de alterações.
        </NewDescription>

        <ContainerCountList>
          {cnpjFormatter(governance?.cnpj ?? '')} - {governance?.legal_name ?? ''}
        </ContainerCountList>
      </NewCard>

      <NewCard style={{ padding: '20px' }}>
        <Styled.ContainerHeader style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap-reverse', alignItems: 'center' }}>
            <div className="container-select-input-governance">
              <Autocomplete
                value={selectedGovernance}
                placeholder="Outras Governanças"
                onChange={state.setSelectedGovernance}
                options={governances.map((item) => ({ ...item, title: cnpjFormatter(item.cnpj) }))}
              />
            </div>
            <Styled.StatusUpdate>
              Atualizada em{' '}
              {governance?.updated_at ? dateFormatted(new Date(governance?.updated_at)) : ''}
            </Styled.StatusUpdate>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Styled.ButtonExport
              style={{ width: 'fit-content', padding: '0 20px' }}
              onClick={() =>
                router.push(hasAccess ? ROUTERS.GOVERNANCE.LIST : ROUTERS.GOVERNANCE.CUSTOMER_LIST)
              }
            >
              Voltar para listagem
            </Styled.ButtonExport>

            <Styled.ButtonExport onClick={() => state.setShowPdf(true)}>
              Exportar
            </Styled.ButtonExport>

            <RenderConditional conditional={hasAccess}>
              <Styled.ButtonExport
                style={{ width: 'fit-content', padding: '0 20px' }}
                onClick={() => router.push(ROUTERS.GOVERNANCE.ADMIN_INCLUDE + '/' + governance?.id)}
              >
                Incluir novas informações
              </Styled.ButtonExport>
            </RenderConditional>
          </div>

          <Styled.Modal open={showPdf} onClose={() => state.setShowPdf(false)}>
            <Styled.ContainerPDFBuilder>
              <Button
                onClick={() => state.setShowPdf(false)}
                style={{
                  position: 'absolute',
                  color: 'white',
                  borderRadius: 100,
                  top: 0,
                  right: 0,
                  width: 0,
                  height: 60
                }}
              >
                <Close style={{ fontSize: 24 }} />
              </Button>

              <PDFBuilder
                setClose={state.setShowPdf}
                governance={{
                  id: governance?.id,
                  cnpj: governance?.cnpj,
                  constitutionAt: governance?.constitution_at,
                  legalName: governance?.legal_name,
                  registrationAt: governance?.registration_at,
                  stateRegistration: governance?.state_registration,
                  status: governance?.status
                }}
              />
            </Styled.ContainerPDFBuilder>
          </Styled.Modal>
        </Styled.ContainerHeader>

        <Styled.ContainerInputs>
          <GovernanceTextField
            label="Status"
            disabled={true}
            labelColor="#EB6209"
            value={governance?.status}
            containerStyles={{ minWidth: 215 }}
            containerClassName="governance-textField"
            onClick={() =>
              handleSubmit(
                ROUTERS.GOVERNANCE.ADMIN_VIEW_LEGAL_NAME,
                ROUTERS.GOVERNANCE.CUSTOMER_VIEW_LEGAL_NAME
              )
            }
          />
          <GovernanceTextField
            label="CNPJ"
            disabled={true}
            containerStyles={{ minWidth: 215 }}
            value={cnpjFormatter(governance?.cnpj)}
            containerClassName="governance-textField"
          />
          <GovernanceTextField
            disabled={true}
            label="Razão Social"
            labelColor="#EB6209"
            value={governance?.legal_name}
            containerStyles={{ flex: 1 }}
            containerClassName="governance-textField"
            onClick={() =>
              handleSubmit(
                ROUTERS.GOVERNANCE.ADMIN_VIEW_LEGAL_NAME,
                ROUTERS.GOVERNANCE.CUSTOMER_VIEW_LEGAL_NAME
              )
            }
          />
          <GovernanceTextField
            label="Capital Social"
            labelColor="#EB6209"
            disabled={true}
            containerStyles={{ minWidth: 215 }}
            containerClassName="governance-textField"
            value={`R$ ${Number(governance?.share_capital ?? 0).toFixed(2)}`}
            onClick={() =>
              handleSubmit(
                ROUTERS.GOVERNANCE.ADMIN_VIEW_SHARE_CAPITAL,
                ROUTERS.GOVERNANCE.CUSTOMER_VIEW_SHARE_CAPITAL
              )
            }
          />
        </Styled.ContainerInputs>

        <Styled.ContainerInputs>
          <GovernanceTextField
            label="Endereço"
            labelColor="#EB6209"
            disabled={true}
            containerStyles={{ flex: 1 }}
            value={governance?.street_address}
            containerClassName="governance-textField"
            onClick={() =>
              handleSubmit(
                ROUTERS.GOVERNANCE.ADMIN_VIEW_ADDRESS,
                ROUTERS.GOVERNANCE.CUSTOMER_VIEW_ADDRESS
              )
            }
          />
          <GovernanceTextField
            disabled={true}
            label="Município - UF"
            containerStyles={{ minWidth: 215 }}
            containerClassName="governance-textField"
            value={governance?.city + ' - ' + governance?.state}
          />
          <GovernanceTextField
            label="País"
            disabled={true}
            value={governance?.country}
            containerStyles={{ minWidth: 200 }}
            containerClassName="governance-textField"
          />
          <GovernanceTextField
            label="CEP"
            disabled={true}
            containerStyles={{ minWidth: 200 }}
            containerClassName="governance-textField"
            value={cepFormatter(governance?.zip_code ?? '')}
          />
        </Styled.ContainerInputs>

        <Styled.ContainerInputs>
          <GovernanceTextField
            disabled={true}
            label="Data de constituição"
            containerStyles={{ minWidth: 200 }}
            containerClassName="governance-textField"
            value={
              governance?.constitution_at ? dateFormatted(new Date(governance.constitution_at)) : ''
            }
          />
          <GovernanceTextField
            disabled={true}
            label="Data de registro na Junta Comercial"
            containerStyles={{ minWidth: 200 }}
            containerClassName="governance-textField"
            value={
              governance?.constitution_at ? dateFormatted(new Date(governance.registration_at)) : ''
            }
          />
          <GovernanceTextField
            disabled={true}
            labelColor="#EB6209"
            label="Inscrição  estadual"
            containerStyles={{ minWidth: 200 }}
            containerClassName="governance-textField"
            value={governance?.state_registration}
            onClick={() =>
              handleSubmit(
                ROUTERS.GOVERNANCE.ADMIN_VIEW_STATE_REGISTRATION,
                ROUTERS.GOVERNANCE.CUSTOMER_VIEW_STATE_REGISTRATION
              )
            }
          />
          <GovernanceTextField
            disabled={true}
            label="Tipo Jurídico"
            labelColor="#EB6209"
            value={governance?.company_type}
            containerStyles={{ flex: 1 }}
            containerClassName="governance-textField"
            onClick={() =>
              handleSubmit(
                ROUTERS.GOVERNANCE.ADMIN_VIEW_COMPANY_TYPE,
                ROUTERS.GOVERNANCE.CUSTOMER_VIEW_COMPANY_TYPE
              )
            }
          />
          <GovernanceTextField
            disabled={true}
            label="NIRE"
            labelColor="#EB6209"
            value={governance?.nire}
            containerStyles={{ minWidth: 215 }}
            containerClassName="governance-textField"
            onClick={() =>
              handleSubmit(
                ROUTERS.GOVERNANCE.ADMIN_VIEW_COMPANY_TYPE,
                ROUTERS.GOVERNANCE.CUSTOMER_VIEW_COMPANY_TYPE
              )
            }
          />
          <GovernanceTextField
            disabled={true}
            label="Data de baixa do CNPJ"
            containerStyles={{ minWidth: 200 }}
            containerClassName="governance-textField"
            value={
              governance?.dissolution_at
                ? dateFormatted(new Date(governance['dissolution_at']))
                : ''
            }
          />
        </Styled.ContainerInputs>

        <Styled.ContainerInputs style={{ alignItems: 'center' }}>
          <GovernanceTextField
            disabled={true}
            labelColor="#EB6209"
            label="Objeto social"
            containerStyles={{ width: '95%' }}
            value={governance?.purpose}
            containerClassName="governance-textField-selected"
            onClick={() =>
              handleSubmit(
                ROUTERS.GOVERNANCE.ADMIN_VIEW_PURPOSE,
                ROUTERS.GOVERNANCE.CUSTOMER_VIEW_PURPOSE
              )
            }
          />
          <Styled.ContainerSelected>
            <ArrowDropDownIcon />
          </Styled.ContainerSelected>
        </Styled.ContainerInputs>

        <Styled.ContainerInputs style={{ alignItems: 'center' }}>
          <GovernanceTextField
            disabled={true}
            label="CNAES"
            labelColor="#EB6209"
            value={governance?.cnae}
            containerStyles={{ width: '95%' }}
            containerClassName="governance-textField-selected"
            onClick={() =>
              handleSubmit(
                ROUTERS.GOVERNANCE.ADMIN_VIEW_CNAES,
                ROUTERS.GOVERNANCE.CUSTOMER_VIEW_CNAES
              )
            }
          />
          <Styled.ContainerSelected>
            <ArrowDropDownIcon />
          </Styled.ContainerSelected>
        </Styled.ContainerInputs>

        <Styled.ContainerHistoric id="inscricao-estadual">
          <Styled.HistoricTitle>Inscrição Estadual</Styled.HistoricTitle>
          <RenderConditional conditional={governance.state_registrations.length > 0}>
            <Styled.ButtonHistoric
              href={`${hasAccess ? ROUTERS.GOVERNANCE.ADMIN_VIEW_STATE_REGISTRATION : ROUTERS.GOVERNANCE.CUSTOMER_VIEW_STATE_REGISTRATION}?id=${governance?.id}`}
            >
              Ver todas
            </Styled.ButtonHistoric>
          </RenderConditional>
          {(governance.state_registrations.length === 0 ? [0] : governance.state_registrations).map(
            (item: any) => (
              <React.Fragment key={item.id}>
                <Styled.ContainerInputs>
                  <GovernanceTextField
                    disabled={true}
                    value={item.state_registration}
                    label="Número da Inscrição Estadual"
                    containerClassName="governance-textField"
                    containerStyles={{ minWidth: 200, borderLeft: 'solid 4px #667085' }}
                  />
                  <GovernanceTextField
                    disabled={true}
                    label="Situação cadastral"
                    containerStyles={{ minWidth: 200 }}
                    containerClassName="governance-textField"
                    value={HistoryStateRegistrationStatusPT[item.status]}
                  />
                  <GovernanceTextField
                    disabled={true}
                    label="Data da Situação Cadastral"
                    containerStyles={{ minWidth: 200 }}
                    containerClassName="governance-textField"
                    value={
                      item.registration_status_at &&
                      dateFormatted(new Date(item.registration_status_at))
                    }
                  />
                  <GovernanceTextField
                    disabled={true}
                    containerStyles={{ flex: 1 }}
                    label="Data do inicio da atividade"
                    containerClassName="governance-textField"
                    value={item.operated_at && dateFormatted(new Date(item.operated_at))}
                  />
                  <GovernanceTextField
                    disabled={true}
                    label="Porte"
                    value={item.company_size}
                    containerStyles={{ minWidth: 215 }}
                    containerClassName="governance-textField"
                  />
                </Styled.ContainerInputs>
                <Styled.ContainerInputs>
                  <GovernanceTextField
                    disabled={true}
                    value={item.tax_regime}
                    label="Regime de Tributação"
                    containerClassName="governance-textField"
                    containerStyles={{ flex: 1, borderLeft: 'solid 4px #667085' }}
                  />
                  <GovernanceTextField
                    disabled={true}
                    containerStyles={{ flex: 1 }}
                    label="Tipo de Inscrição Estadual"
                    value={item.state_registration_type}
                    containerClassName="governance-textField"
                  />
                </Styled.ContainerInputs>
              </React.Fragment>
            )
          )}
        </Styled.ContainerHistoric>

        <Styled.ContainerHistoric>
          <Styled.HistoricTitle>Inscrição Municipal</Styled.HistoricTitle>
          <RenderConditional conditional={governance.municipal_registrations.length > 0}>
            <Styled.ButtonHistoric
              href={`${hasAccess ? ROUTERS.GOVERNANCE.ADMIN_VIEW_MUNICIPAL_REGISTRATION : ROUTERS.GOVERNANCE.CUSTOMER_VIEW_MUNICIPAL_REGISTRATION}?id=${governance?.id}`}
            >
              Ver todas
            </Styled.ButtonHistoric>
          </RenderConditional>

          {(governance.municipal_registrations.length
            ? governance.municipal_registrations
            : [0]
          ).map((item: any) => (
            <React.Fragment key={item.id}>
              <Styled.ContainerInputs>
                <GovernanceTextField
                  disabled={true}
                  value={item.municipal_registration}
                  label="Número da Inscrição Municipal"
                  containerClassName="governance-textField"
                  containerStyles={{ flex: 1, borderLeft: 'solid 4px #667085' }}
                />
                <GovernanceTextField
                  disabled={true}
                  value={item.status}
                  label="Situação Cadastral"
                  containerStyles={{ flex: 1 }}
                  containerClassName="governance-textField"
                />
                <GovernanceTextField
                  disabled={true}
                  label="Data da Inscrição"
                  containerStyles={{ flex: 1 }}
                  containerClassName="governance-textField"
                  value={item.created_at ? dateFormatted(new Date(item.created_at)) : ''}
                />
                <GovernanceTextField
                  disabled={true}
                  containerStyles={{ flex: 1 }}
                  label="Data da Última Atualização"
                  containerClassName="governance-textField"
                  value={item.updated_at ? dateFormatted(new Date(item.updated_at)) : ''}
                />
              </Styled.ContainerInputs>
              <Styled.ContainerInputs>
                <GovernanceTextField
                  disabled={true}
                  value={item.contact}
                  label="E-mail cadastrado"
                  containerClassName="governance-textField"
                  containerStyles={{ flex: 1, borderLeft: 'solid 4px #667085' }}
                />
              </Styled.ContainerInputs>
              <Styled.ContainerInputs>
                <GovernanceTextAreaField
                  disabled={true}
                  label="Dados do contador"
                  value={item.counter_data}
                  containerClassName="governance-textField"
                  containerStyles={{ flex: 1, borderLeft: 'solid 4px #667085' }}
                />
              </Styled.ContainerInputs>
            </React.Fragment>
          ))}
        </Styled.ContainerHistoric>

        <Styled.ContainerHistoric>
          <Styled.HistoricTitle>Titulariedade e Gestão</Styled.HistoricTitle>
          <RenderConditional conditional={governance?.management.length > 0}>
            <Styled.ButtonHistoric
              href={`${hasAccess ? ROUTERS.GOVERNANCE.ADMIN_VIEW_MANAGEMENTS : ROUTERS.GOVERNANCE.CUSTOMER_VIEW_MANAGEMENTS}?id=${governance?.id}`}
            >
              Ver todas
            </Styled.ButtonHistoric>
          </RenderConditional>
          {governance?.management.slice(0, 3).map((item) => (
            <Styled.ContainerInputs key={item.id}>
              <GovernanceTextField
                disabled={true}
                label="Perfil"
                value={item.profile}
                containerClassName="governance-textField border-left"
                containerStyles={{ width: 420, borderLeft: 'solid 4px #667085' }}
              />
              <GovernanceTextField
                disabled={true}
                label="Nome"
                value={item.name}
                containerStyles={{ flex: 1 }}
                containerClassName="governance-textField"
              />
            </Styled.ContainerInputs>
          ))}
        </Styled.ContainerHistoric>

        <Styled.ContainerHistoric>
          <Styled.HistoricTitle>Licenciamento e Alvarás</Styled.HistoricTitle>
          <RenderConditional conditional={governance?.licenses.length > 0}>
            <Styled.ButtonHistoric
              href={`${hasAccess ? ROUTERS.GOVERNANCE.ADMIN_VIEW_LICENSE : ROUTERS.GOVERNANCE.CUSTOMER_VIEW_LICENSE}?id=${governance?.id}`}
            >
              Ver todas
            </Styled.ButtonHistoric>
          </RenderConditional>

          {governance?.licenses.slice(0, 3).map((item) => (
            <Styled.ContainerInputs key={item.id}>
              <GovernanceTextField
                disabled={true}
                label="Data de Emissão"
                value={dateFormatted(new Date(item.created_at))}
                containerClassName="governance-textField border-left"
                containerStyles={{ width: 200, borderLeft: 'solid 4px #667085' }}
              />
              <GovernanceTextField
                disabled={true}
                label="Data de Vencimento"
                containerStyles={{ width: 200 }}
                containerClassName="governance-textField"
                value={item.expired_at ? dateFormatted(new Date(item.expired_at)) : null}
              />
              <GovernanceTextField
                disabled={true}
                label="Licença / Alvará"
                value={item.title}
                containerStyles={{ flex: 1 }}
                containerClassName="governance-textField"
              />
            </Styled.ContainerInputs>
          ))}
        </Styled.ContainerHistoric>

        <Styled.ContainerHistoric>
          <Styled.HistoricTitle>Filiais</Styled.HistoricTitle>
          <RenderConditional conditional={governance?.branches?.length > 0}>
            <Styled.ButtonHistoric
              href={`${hasAccess ? ROUTERS.GOVERNANCE.ADMIN_VIEW_BRANCHES : ROUTERS.GOVERNANCE.CUSTOMER_VIEW_BRANCHES}?id=${governance?.id}`}
            >
              Ver todas
            </Styled.ButtonHistoric>
          </RenderConditional>

          {governance?.branches?.slice(0, 3).map((item) => (
            <Styled.ContainerInputs key={item.id}>
              <GovernanceTextField
                disabled={true}
                label="Data de abertura"
                value={dateFormatted(new Date(item.created_at))}
                containerClassName="governance-textField border-left"
                containerStyles={{ width: 200, borderLeft: 'solid 4px #667085' }}
              />
              <GovernanceTextField
                disabled={true}
                label="CNPJ"
                value={cnpjFormatter(item.cnpj)}
                containerStyles={{ width: 200 }}
                containerClassName="governance-textField"
              />
              <GovernanceTextField
                disabled={true}
                label="Endereço"
                value={item.street_address}
                containerStyles={{ width: 370 }}
                containerClassName="governance-textField"
              />
              <GovernanceTextField
                disabled={true}
                label="Cidade"
                value={item.city}
                containerStyles={{ width: 200 }}
                containerClassName="governance-textField"
              />
              <GovernanceTextField
                disabled={true}
                label="UF"
                value={item.state}
                containerStyles={{ width: 100 }}
                containerClassName="governance-textField"
              />

              <RenderConditional conditional={item.is_governance_parent}>
                <Link
                  style={{
                    alignSelf: 'center',
                    flex: 0.5,
                    display: 'flex',
                    justifyContent: 'flex-end'
                  }}
                  href={`${hasAccess ? ROUTERS.GOVERNANCE.ADMIN_VIEW : ROUTERS.GOVERNANCE.CUSTOMER_VIEW}/${item.id}`}
                >
                  <AnchorIcon />
                </Link>
              </RenderConditional>
            </Styled.ContainerInputs>
          ))}
        </Styled.ContainerHistoric>
      </NewCard>
    </NewContainerLayout>
  );
}
