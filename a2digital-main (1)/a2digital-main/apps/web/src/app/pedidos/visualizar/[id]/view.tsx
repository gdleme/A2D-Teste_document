'use client';

import { DashboardCustomerGraphics } from '@/app/dashboard/components/DashboardCustomerGraphics';
import { useRouter } from '@bprogress/next';
import { Accordion, AccordionDetails, AccordionSummary, MenuItem, Select } from '@mui/material';
import { Table, Tbody, Td, Th, Thead, Tr } from 'react-super-responsive-table';
import 'react-super-responsive-table/dist/SuperResponsiveTableStyle.css';

import { Button, ButtonIcon, RenderConditional } from '@/components';
import {
  BackIcon,
  DownloadIcon,
  MinusOffIcon,
  MinusOnIcon,
  SharedIcon,
  UsersIcon
} from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { ShareProjectModal } from '@/components/Modals/ShareProjectModal';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';

import './styles.css';
import { CloseIcon } from '@/assets/svgs/close-icon';
import { ConfirmDeleteReportModal } from '@/components/Modals/ConfirmDeleteReportModal';

import { ProgramReportOrderModal } from '@/components/Modals/ProgramReportOrderModal';
import { SuccessReportsModal } from '@/components/Modals/SuccessReportsModal';
import { ViewFiltersOrderModal } from '@/components/Modals/ViewFiltersOrderModal';

import { CustomSpinner } from '@/components/Spinner';
import { useUser } from '@/hooks/useUser';
import type { Project } from '@/schemas';
import { dateFormatted } from '@/utils';
import { currencyFormatter } from '@/utils/currencyFormatter';
import Image from 'next/image';
import Link from 'next/link';
import { useViewOrderById } from './useViewOrderById';

export function ViewOrderById({ project }: { project: Project }) {
  const { user } = useUser();
  const router = useRouter();
  const { percentage, tab, scopes, tasks, ...state } = useViewOrderById(project.data);

  return (
    <NewContainerLayout>
      <NewCard>
        <BackIcon
          onClick={() => router.back()}
          style={{ margin: '20px 0 10px 0', cursor: 'pointer' }}
        />
        <NewTitle>{project.data.title}</NewTitle>
        <NewDescription>
          Nesta área são relacionados os dados do projeto para acompanhamento.
        </NewDescription>

        <h3 className="mt-5 project-view-title">Andamento do projeto:</h3>

        <div className="project-view-progress my-4">
          <div className="h-full bg-primary" style={{ width: `${percentage}%` }} />
          <p>{percentage.toFixed(0)}%</p>
        </div>
      </NewCard>

      <div className="tabs">
        <div
          className="w-36 justify-center"
          onClick={() => state.setTab('tab-1')}
          style={{ background: tab === 'tab-1' ? 'white' : 'transparent' }}
        >
          Resumo
        </div>
        <div
          className="w-36 justify-center"
          onClick={() => state.setTab('tab-2')}
          style={{ background: tab === 'tab-2' ? 'white' : 'transparent' }}
        >
          Dashboard
        </div>

        <RenderConditional
          conditional={state.userProjectRole !== 'VISITOR' || user?.role === 'ADMIN'}
        >
          <div
            className="w-36 justify-center"
            onClick={() => state.setTab('tab-3')}
            style={{ background: tab === 'tab-3' ? 'white' : 'transparent' }}
          >
            Membros
          </div>
        </RenderConditional>
        <RenderConditional conditional={!!state.userProjectRole || user?.role === 'ADMIN'}>
          <div
            className="w-36 justify-center"
            onClick={() => state.setTab('tab-4')}
            style={{ background: tab === 'tab-4' ? 'white' : 'transparent' }}
          >
            Relatórios
          </div>
        </RenderConditional>
      </div>
      <RenderConditional conditional={tab === 'tab-1'}>
        <NewCard style={{ padding: 0, background: '#f6f6f6' }}>
          <div className="orders-viewer-header-container bg-white">
            <h1>Comercial</h1>

            <div className="orders-viewer-header-container-left">
              <DownloadIcon
                onClick={state.handleDownloadPDF}
                className="orders-viewer-header-icon-upload"
              />

              <RenderConditional
                conditional={state.userProjectRole !== 'VISITOR' || user?.role === 'ADMIN'}
              >
                <SharedIcon
                  style={{ height: '24px', width: '24px' }}
                  className="orders-viewer-header-icon-upload"
                  onClick={() => state.setSharedProjectModalOpen(true)}
                />
              </RenderConditional>

              <RenderConditional conditional={state.hasReport}>
                <Button onClick={() => state.setIsOpenCreateFiltersReportsModal(true)}>
                  Programar relatório
                </Button>
              </RenderConditional>
              <RenderConditional conditional={state.hasReport}>
                <div className="orders-viewer-header-container-left-autocomplete">
                  <Autocomplete
                    options={scopes}
                    hasNotTags={true}
                    placeholder="Pacote"
                    value={state.filters.scopes as any}
                    onChange={(value) =>
                      state.setFilters((prev) => ({ ...prev, scopes: value }) as any)
                    }
                  />
                </div>

                <div className="orders-viewer-header-container-left-autocomplete">
                  <Autocomplete
                    options={tasks}
                    hasNotTags={true}
                    placeholder="Serviço"
                    value={state.filters.tasks as any}
                    onChange={(value) =>
                      state.setFilters((prev) => ({ ...prev, tasks: value }) as any)
                    }
                  />
                </div>
                <Button onClick={state.handleToggleFilter}>
                  {state.hasFilter ? 'Limpar' : 'Filtrar'}
                </Button>
              </RenderConditional>
            </div>
          </div>

          <div className="orders-viewer-finance">
            <table className="border-none">
              <thead>
                <tr>
                  <th>Proposta</th>
                  <th>Solicitante</th>
                  <th>E-mail</th>
                  <th>Data de aprovação</th>
                  <th>Valor da proposta</th>
                </tr>
              </thead>

              <tbody>
                <RenderConditional conditional={project.data?.commercials?.length > 0}>
                  {project.data?.commercials?.map((proposal) => (
                    <tr key={proposal.id}>
                      <td>
                        <Link
                          target="_blank"
                          rel="noreferrer"
                          className="document-link"
                          href={proposal.document_url || ''}
                        >
                          {proposal.proposal}
                        </Link>
                      </td>
                      <td>{proposal.name}</td>
                      <td>{proposal.email}</td>
                      <td>{dateFormatted(new Date(proposal.approved_at))}</td>
                      <td>{currencyFormatter(Number(proposal.total_value || 0))}</td>
                    </tr>
                  ))}
                </RenderConditional>

                <RenderConditional conditional={project.data?.commercials?.length === 0}>
                  <tr>
                    <td
                      colSpan={6}
                      style={{ textAlign: 'center' }}
                      className="py-6 text-gray-500 font-medium"
                    >
                      Nenhum item encontrado
                    </td>
                  </tr>
                </RenderConditional>
              </tbody>
            </table>
          </div>

          <div>
            <div className="bg-white pt-2 mt-2 rounded-xl">
              <h2 className="orders-viewer-finance-h2">Operacional</h2>

              {project.data.scopes
                .filter((item) =>
                  state.hasFilter && state.scopeIds.length ? state.scopeIds.includes(item.id) : true
                )
                .map((scope) => (
                  <Accordion
                    key={scope.id}
                    onChange={() => state.toggleOptions(scope.id)}
                    className="mui-paper-root-mui-accordion-root"
                  >
                    <AccordionSummary
                      aria-controls="panel1-content"
                      id="panel1-header"
                      className="mb-4"
                    >
                      <div className="orders-viewer-accordion-container">
                        <p>Pacote</p>
                        <div className="orders-viewer-accordion-icon">
                          {state.options.includes(scope.id) ? <MinusOffIcon /> : <MinusOnIcon />}
                        </div>
                        <p>{scope.title}</p>
                      </div>
                    </AccordionSummary>
                    {scope.tasks
                      .filter((item) =>
                        state.hasFilter && state.taskIds.length
                          ? state.taskIds.includes(item.id)
                          : true
                      )
                      .map((task) => (
                        <AccordionDetails key={task.id}>
                          <div className="orders-viewer-accordion-content">
                            <h3>
                              Serviço
                              <span>{task.title}</span>
                            </h3>

                            <div className="orders-viewer-accordion-table">
                              <table style={{ borderSpacing: '0 20px' }}>
                                <thead>
                                  <tr className="bg-gray-250">
                                    <th className="status">Status</th>
                                    <th className="protocol">N° do protocolo</th>
                                    <th className="history">Histórico</th>
                                    <th className="text-center">Data Historico</th>
                                    <th className="text-center">Doc. Registrado</th>
                                  </tr>
                                </thead>

                                <tbody>
                                  {task.task_pendencies.map((pendency) => (
                                    <tr key={pendency.id}>
                                      <td className="status bg-gray-250">
                                        {state.status[pendency?.status] || 'A iniciar'}
                                      </td>
                                      <td
                                        onClick={() =>
                                          state.handleDownloadDocument(pendency?.protocol)
                                        }
                                        className="protocol underline cursor-pointer bg-gray-250"
                                      >
                                        {pendency?.protocol}
                                      </td>
                                      <td className="history bg-gray-250">{pendency?.title}</td>
                                      <td className="text-center bg-gray-250">
                                        {dateFormatted(new Date(pendency?.created_at))}
                                      </td>
                                      <td className="text-center bg-gray-250">
                                        <RenderConditional
                                          conditional={
                                            pendency?.documents?.length > 0 && !!pendency?.title
                                          }
                                        >
                                          <Image
                                            alt="report"
                                            src={require('@/assets/images/report.png')}
                                            className="orders-viewer-header-icon-upload"
                                            onClick={() =>
                                              state.handleDownloadDocuments(pendency?.documents)
                                            }
                                          />
                                        </RenderConditional>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </AccordionDetails>
                      ))}
                  </Accordion>
                ))}
            </div>

            {/* <div className="orders-viewer-finance bg-white pt-2 mt-2 rounded-xl">
              <h2>Financeiro</h2>

              <table>
                <thead>
                  <tr>
                    <th>Nr. Nota</th>
                    <th>Nota fiscal</th>
                    <th>Fatura</th>
                    <th>Boleto</th>
                    <th>Faturado</th>
                    <th>Valor recebido</th>
                    <th>Valor em aberto</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>3851</td>
                    <td>Aquivo NF</td>
                    <td>Aquivo Fatura</td>
                    <td>Aquivo Boleto</td>
                    <td>R$ 10.000,00</td>
                    <td>R$ 0,00</td>
                    <td>R$ 10.000,00</td>
                  </tr>

                  <tr>
                    <td>3851</td>
                    <td>Aquivo NF</td>
                    <td>Aquivo Fatura</td>
                    <td>Aquivo Boleto</td>
                    <td>R$ 10.000,00</td>
                    <td>R$ 0,00</td>
                    <td>R$ 10.000,00</td>
                  </tr>

                  <tr className="total">
                    <td>Total</td>
                    <td />
                    <td />
                    <td />
                    <td>R$ 30.000,00</td>

                    <td>R$ 10.000,00</td>

                    <td>R$ 20.000,00</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="orders-viewer-finance bg-white pt-2 mt-2 rounded-xl">
              <h2>Nota de Débito</h2>

              <table>
                <thead>
                  <tr>
                    <th>Descrição</th>
                    <th>Guia</th>
                    <th>Comprovante</th>
                    <th>Boleto</th>
                    <th>Valor adiantado</th>
                    <th>Valor recebido</th>
                    <th>Valor em aberto</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>Descrição do reembolso</td>
                    <td>Aquivo Guia</td>
                    <td>Aquivo Comprovante</td>
                    <td>Aquivo Boleto</td>
                    <td>R$ 10.000,00</td>
                    <td>R$ 0,00</td>
                    <td>R$ 10.000,00</td>
                  </tr>

                  <tr>
                    <td>3851</td>
                    <td>Aquivo NF</td>
                    <td>Aquivo Fatura</td>
                    <td>Aquivo Boleto</td>
                    <td>R$ 10.000,00</td>
                    <td>R$ 0,00</td>
                    <td>R$ 10.000,00</td>
                  </tr>

                  <tr className="total">
                    <td>Total</td>
                    <td />
                    <td />
                    <td />
                    <td>R$ 30.000,00</td>

                    <td>R$ 10.000,00</td>

                    <td>R$ 20.000,00</td>
                  </tr>
                </tbody>
              </table>
            </div> */}
          </div>
        </NewCard>
      </RenderConditional>

      <RenderConditional conditional={tab === 'tab-2'}>
        <DashboardCustomerGraphics
          data={state.dashboard}
          filters={state.filterChart}
          setFilters={state.setFilterChart}
        />
      </RenderConditional>

      <RenderConditional conditional={tab === 'tab-3'}>
        <NewCard>
          <div className="orders-viewer-members-header">
            <div className="orders-viewer-members-header-title">
              <UsersIcon />
              <p>Membros do Projeto</p>
            </div>

            <ButtonIcon
              style={{ width: '200px', background: '#F08019' }}
              onClick={() => state.setSharedProjectModalOpen(true)}
            >
              Adicionar Membro
            </ButtonIcon>
          </div>
          <div style={{ height: '10rem' }} />
          <Table className="orders-viewer-table">
            <Thead>
              <Tr>
                <Th>Nome</Th>
                <Th>E-mail</Th>
                <Th className="align-center">Função</Th>
                <Th className="align-center">Pode programar relatórios</Th>
                <Th className="align-center">Ação</Th>
              </Tr>
            </Thead>

            <Tbody>
              <RenderConditional conditional={state.usersProject.length > 0}>
                {state.usersProject.map((user, index) => (
                  <Tr key={user.id}>
                    <Td>{user.name}</Td>
                    <Td className="underline">{user.email}</Td>
                    <Td className="align-center">
                      <Select
                        displayEmpty
                        value={user.role}
                        className="orders-viewer-members-table-select"
                        style={{
                          fontFamily: 'var(--font-roboto)',
                          height: 30,
                          fontSize: 12,
                          color: '#667085'
                        }}
                        onChange={(e) =>
                          state.handleChangeUserProject('role', e.target.value, index, user.user_id)
                        }
                      >
                        <MenuItem
                          value={user.role}
                          className="orders-viewer-members-table-select-item"
                          style={{
                            fontFamily: 'var(--font-roboto)',
                            fontSize: 12,
                            color: '#667085'
                          }}
                        >
                          Proprietário
                        </MenuItem>
                        <MenuItem
                          value="VISITOR"
                          className="orders-viewer-members-table-select-item"
                          style={{
                            fontFamily: 'var(--font-roboto)',
                            fontSize: 12,
                            color: '#667085'
                          }}
                        >
                          Visitante
                        </MenuItem>
                      </Select>
                    </Td>
                    <Td className="align-center">
                      <Select
                        displayEmpty
                        value={user.can_generate_reports ? 'SIM' : 'NÂO'}
                        className="orders-viewer-members-table-select"
                        style={{
                          fontFamily: 'var(--font-roboto)',
                          height: 30,
                          fontSize: 12,
                          color: '#667085'
                        }}
                        onChange={(e) =>
                          state.handleChangeUserProject(
                            'can_generate_reports',
                            e.target.value === 'SIM',
                            index,
                            user.user_id
                          )
                        }
                      >
                        <MenuItem
                          value="SIM"
                          className="orders-viewer-members-table-select-item"
                          style={{
                            fontFamily: 'var(--font-roboto)',
                            fontSize: 12,
                            color: '#667085'
                          }}
                        >
                          Sim
                        </MenuItem>
                        <MenuItem
                          value="NÂO"
                          className="orders-viewer-members-table-select-item"
                          style={{
                            fontFamily: 'var(--font-roboto)',
                            fontSize: 12,
                            color: '#667085'
                          }}
                        >
                          Não
                        </MenuItem>
                      </Select>
                    </Td>
                    <Td className="align-center">
                      <button
                        onClick={() => state.handleDeleteUserProject(user.user_id)}
                        className="orders-viewer-members-table-button-remove"
                      >
                        Remover
                      </button>
                    </Td>
                  </Tr>
                ))}
              </RenderConditional>

              <RenderConditional conditional={state.isLoadingUsersProject}>
                <Tr>
                  <Td colSpan={5}>
                    <div className="flex justify-center items-center h-20">
                      <CustomSpinner />
                    </div>
                  </Td>
                </Tr>
              </RenderConditional>

              <RenderConditional conditional={state.usersProject.length === 0}>
                <Tr>
                  <Td colSpan={5} className="align-center">
                    Nenhum item encontrado
                  </Td>
                </Tr>
              </RenderConditional>
            </Tbody>
          </Table>
        </NewCard>
      </RenderConditional>

      <RenderConditional conditional={tab === 'tab-4'}>
        <NewCard className="orders-viewer-reports-table">
          <div style={{ height: '2rem' }} />
          <Table className="orders-viewer-table">
            <Thead>
              <Tr>
                <Th>Recorrência</Th>
                <Th>Programado por</Th>
                <Th className="align-center">Filtros Aplicados</Th>
                <Th className="align-center">Último envio</Th>
                <Th className="align-center">Próxima Ocorrência</Th>
                <Th className="align-center">Encerramento</Th>
                <Th className="align-center">Status</Th>
                <Th className="align-center">Ação</Th>
              </Tr>
            </Thead>

            <Tbody>
              <RenderConditional conditional={state.reports.length > 0}>
                {state.reports.map((report) => (
                  <Tr key={report.id}>
                    <Td>
                      {state.reportRecurringMap[report.scheduling['RECURRING']] || 'Não programado'}
                    </Td>
                    <Td>{report.created_by_name}</Td>
                    <Td
                      onClick={() => state.setReport(report)}
                      className="align-center underline cursor-pointer"
                    >
                      Ver filtros
                    </Td>
                    <Td className="align-center">
                      {dateFormatted(new Date(report.updated_at))} {report.scheduling['HOUR']}
                    </Td>
                    <Td className="align-center">
                      {dateFormatted(new Date(report.scheduling['NEXT_RUN_DATE']))}{' '}
                      {report.scheduling['HOUR']}
                    </Td>
                    <Td className="align-center">
                      {report.scheduling['END_DATE'] &&
                        dateFormatted(new Date(report.scheduling['END_DATE']))}
                    </Td>
                    <Td className="align-center">
                      {state.reportStatusMap[report.status] || 'Error status'}
                    </Td>
                    <Td className="align-center">
                      <RenderConditional conditional={report.status !== 'DELETED'}>
                        <CloseIcon
                          ref={state.closeIconRef}
                          className="cursor-pointer"
                          onMouseLeave={state.handleMouseUpCapture}
                          onMouseOver={state.handleMouseDownCapture}
                          onClick={() => {
                            state.reportIdRef.current = report.id;
                            state.setIsOpenReportsModal(true);
                          }}
                        />
                      </RenderConditional>
                    </Td>
                  </Tr>
                ))}
              </RenderConditional>

              <RenderConditional conditional={state.isLoadingReports}>
                <Tr>
                  <Td colSpan={8}>
                    <div className="flex justify-center items-center h-20">
                      <CustomSpinner />
                    </div>
                  </Td>
                </Tr>
              </RenderConditional>

              <RenderConditional
                conditional={state.reports.length === 0 && !state.isLoadingReports}
              >
                <Tr>
                  <Td colSpan={8} className="align-center">
                    Nenhum item encontrado
                  </Td>
                </Tr>
              </RenderConditional>
            </Tbody>
          </Table>
        </NewCard>
      </RenderConditional>

      <ShareProjectModal
        open={state.sharedProjectModalOpen}
        isLoading={state.isLoadingSharedUserProject}
        onClose={() => state.setSharedProjectModalOpen(false)}
        onSubmit={(form) => state.handleShareProjectSubmit(form)}
      />

      <ConfirmDeleteReportModal
        open={state.isOpenReportsModal}
        isLoading={state.isLoadingDeleteReport}
        onSubmit={state.handleConfirmReportDelete}
        onClose={() => state.setIsOpenReportsModal(false)}
      />
      <SuccessReportsModal
        open={state.isOpenSuccessReportsModal}
        onClose={() => state.setIsOpenSuccessReportsModal(false)}
      />

      <ProgramReportOrderModal
        type="create"
        isLoading={state.isLoadingCreateReport}
        onSubmit={state.handleCreateReportSubmit}
        open={state.isOpenCreateFiltersReportsModal}
        onClose={() => state.setIsOpenCreateFiltersReportsModal(false)}
      />

      <RenderConditional
        conditional={state.showCancelModal.left !== 0 && state.showCancelModal.top !== 0}
      >
        <div
          className="orders-viewer-members-table flex items-center justify-center"
          style={{ top: state.showCancelModal.top - 5, left: state.showCancelModal.left - 130 }}
        >
          Cancelar Envio
        </div>
      </RenderConditional>

      <ViewFiltersOrderModal
        data={state.report?.filters}
        open={state.report !== null}
        onClose={() => state.setReport(null)}
      />
    </NewContainerLayout>
  );
}
