'use client';

import { RenderConditional } from '@/components';
import { BackIcon, DownloadIcon } from '@/components/Icon/Icons';
import { AutocompleteList } from '@/components/Inputs/AutocompleteList';
import { NewCard } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';
import type { Project, Role, User } from '@/schemas';
import { useRouter } from '@bprogress/next';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import moment from 'moment';
import { useOrderSharedView } from './useOrderSharedView';
import './styles.css';
import { CustomSpinner } from '@/components/Spinner';
import { Sidebar } from '@/components/side-bar';
import { Accordion, AccordionDetails, AccordionSummary } from '@mui/material';
import React from 'react';

interface Props {
  role: Role;
  user: User;
  project: Project['data'];
}
const status = { OPEN: 'A iniciar', IN_PROGRESS: 'Em andamento', CLOSED: 'Concluídos' };
export function OrderSharedView({ project: order, role, user }: Props) {
  const router = useRouter();
  const { ref, project, option, ...state } = useOrderSharedView({ order });

  return (
    <div
      className="orders-container"
      style={{ padding: user.role === 'ADMIN' ? '20px 20px 20px 100px' : 20 }}
    >
      <RenderConditional conditional={user.role === 'ADMIN'}>
        <Sidebar />
      </RenderConditional>
      <div className="orders-content">
        <NewCard>
          <BackIcon
            style={{ margin: '20px 0 10px 0', cursor: 'pointer' }}
            onClick={() => router.back()}
          />
          <NewTitle>Acompanhamento de pedido</NewTitle>
          <NewDescription>#{order.comercial_ticket}</NewDescription>
          <p className="view-order-by-id-title">{order.title}</p>
          <NewDescription>{moment(order.created_at).format('DD/MM/YYYY')}</NewDescription>

          <div className="view-order-by-id-status-container">
            <p>Andamento</p>

            <div>
              <div className="status">
                <div
                  style={project.status === 'OPENING' ? { borderRadius: 10 } : {}}
                  className={
                    ['OPENING', 'ELABORATION', 'PROTOCOL', 'CONCLUSION'].includes(project.status)
                      ? 'status-active'
                      : ''
                  }
                >
                  <span>Abertura</span>
                </div>
                <div
                  className={
                    ['ELABORATION', 'PROTOCOL', 'CONCLUSION'].includes(project.status)
                      ? 'status-active'
                      : ''
                  }
                  style={
                    project.status === 'ELABORATION'
                      ? { borderTopRightRadius: 10, borderBottomRightRadius: 10 }
                      : {}
                  }
                >
                  <span>Elaboração</span>
                </div>
                <div
                  className={
                    ['PROTOCOL', 'CONCLUSION'].includes(project.status) ? 'status-active' : ''
                  }
                  style={
                    project.status === 'PROTOCOL'
                      ? { borderTopRightRadius: 10, borderBottomRightRadius: 10 }
                      : {}
                  }
                >
                  <span>Protocolo</span>
                </div>
                <div
                  className={['CONCLUSION'].includes(project.status) ? 'status-active' : ''}
                  style={
                    project.status === 'CONCLUSION'
                      ? { borderTopRightRadius: 10, borderBottomRightRadius: 10 }
                      : {}
                  }
                >
                  <span>Conclusão</span>
                </div>
              </div>

              <div className="status-title">
                <p className={project.status === 'OPENING' ? 'status-title-active' : ''}>
                  Abertura
                </p>
                <p
                  className={['ELABORATION'].includes(project.status) ? 'status-title-active' : ''}
                >
                  Elaboração
                </p>
                <p className={['PROTOCOL'].includes(project.status) ? 'status-title-active' : ''}>
                  Protocolo
                </p>
                <p className={['CONCLUSION'].includes(project.status) ? 'status-title-active' : ''}>
                  Conclusão
                </p>
              </div>
            </div>
          </div>
          <RenderConditional conditional={role === 'OWNER'}>
            <div className="view-order-by-id-assignment-container">
              <div className="view-order-by-id-assignment-content">
                <AutocompleteList
                  isDelete={false}
                  onChange={() => {}}
                  options={state.projectsOwner}
                  placeholder="Usuários com acesso de proprietário"
                />
              </div>

              <div className="view-order-by-id-assignment-content">
                <AutocompleteList
                  isDelete={false}
                  onChange={() => {}}
                  options={state.projectsVisitor}
                  placeholder="Usuários com acesso de visitante"
                />
              </div>
            </div>
          </RenderConditional>
        </NewCard>

        <div className="customer-orders-list-tabs">
          <p
            className={option === 'atividades' ? 'customer-orders-list-tabs-active' : ''}
            onClick={() => state.handleOptionChange('atividades')}
          >
            Atividades
          </p>
          <p
            className={option === 'pendências' ? 'customer-orders-list-tabs-active' : ''}
            onClick={() => state.handleOptionChange('pendências')}
          >
            Pendências
            <RenderConditional
              conditional={project.scopes.some((item) =>
                item.tasks.some((b) => b.task_pendencies.length)
              )}
            >
              <div />
            </RenderConditional>
          </p>
          <p
            className={option === 'arquivos' ? 'customer-orders-list-tabs-active' : ''}
            onClick={() => state.handleOptionChange('arquivos')}
          >
            Arquivos
          </p>
        </div>

        <RenderConditional conditional={option === 'atividades'}>
          {project.scopes.map((scope) =>
            scope.tasks.map((task) => (
              <NewCard key={task.id}>
                <Accordion
                  key={task.id}
                  className="view-order-by-id-accordion-container"
                  onChange={() => state.setExpanded(state.expanded === task.id ? '' : task.id)}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                  >
                    <p
                      className="view-order-by-id-accordion-title"
                      data-active={state.expanded === task.id}
                    >
                      {status[task.status]} + #{task.operational_ticket} + <span>{task.title}</span>
                    </p>
                  </AccordionSummary>
                  <AccordionDetails className="view-order-by-id-accordion-container-description">
                    <span>Descrição da Tarefa</span>
                    <br />
                    <span>{task.description}</span>

                    <p>
                      Nome do Responsável: <span className="send">{task.assigned_user.name}</span>
                    </p>

                    <p>
                      Data de protocolo: <span>{moment(task.protocoled).format('DD/MM/YYYY')}</span>
                    </p>
                    <p>
                      Documento para download:{' '}
                      {task.task_documents.map((task_document) => (
                        <span key={task_document.id} className="download-document">
                          {task_document?.title}
                        </span>
                      ))}
                    </p>
                  </AccordionDetails>
                </Accordion>
              </NewCard>
            ))
          )}
        </RenderConditional>

        <RenderConditional conditional={option === 'pendências'}>
          <RenderConditional
            conditional={project.scopes.some((item) =>
              item.tasks.some((b) => b.task_pendencies.length)
            )}
          >
            {project.scopes.map((scope) => (
              <React.Fragment key={scope.id}>
                {scope.tasks
                  .filter((item) => item.task_pendencies.length)
                  .map((task) => (
                    <NewCard key={task.id}>
                      <Accordion
                        key={task.id}
                        className="view-order-by-id-accordion-container"
                        onChange={() =>
                          state.setExpanded(state.expanded === task.id ? '' : task.id)
                        }
                      >
                        <AccordionSummary
                          expandIcon={<ExpandMoreIcon />}
                          aria-controls="panel1-content"
                          id="panel1-header"
                        >
                          <p
                            className="view-order-by-id-accordion-title"
                            data-active={state.expanded === task.id}
                          >
                            {status[task.status]} + #{task.operational_ticket} +{' '}
                            <span>{task.title}</span>
                          </p>
                        </AccordionSummary>
                        <AccordionDetails className="view-order-by-id-accordion-container-pending">
                          <p>Descrição da Pendência</p>
                          <p>{task.task_pendencies.map((item) => item.title).join(', ')}</p>
                          {/* <input
                            type="file"
                            accept=".pdf"
                            ref={(el) => (ref.current[index] = el) as any}
                            onChange={(e) => state.handleChangeFile(e.target.files[0], task.id)}
                          /> */}
                        </AccordionDetails>
                      </Accordion>
                    </NewCard>
                  ))}
              </React.Fragment>
            ))}
          </RenderConditional>

          <RenderConditional
            conditional={
              !project.scopes.some((item) => item.tasks.some((b) => b.task_pendencies.length))
            }
          >
            <NewCard style={{ padding: 20 }}>
              <h1 className="message">Não há pendências relacionadas.</h1>
            </NewCard>
          </RenderConditional>
        </RenderConditional>

        <RenderConditional conditional={option === 'arquivos'}>
          <RenderConditional conditional={state.documents.length > 0}>
            <NewCard style={{ padding: 20 }}>
              <p className="files-title">Arquivos para Download</p>

              {/* {state.documents.map((doc, index) => (
                <div key={doc.id} className="container-file-download">
                  <p>
                    #{doc.id} + {state.removerUUID(doc.document?.title)}
                  </p>
                  {state.isLoadingDownloadDocument &&
                  state.isLoadingDownloadIds.current.includes(index) ? (
                    <CustomSpinner styles={{ width: 16, height: 16 }} />
                  ) : (
                    <DownloadIcon />
                  )}
                  <input
                    type="file"
                    accept=".pdf"
                    ref={(el) => (ref.current[index] = el) as any}
                    onChange={(e) => state.handleChangeFile(e.target.files[0], doc.taskId, index)}
                  />
                  {state.isLoadingUploadDocument &&
                  state.isLoadingUploadIds.current.includes(index) ? (
                    <CustomSpinner styles={{ width: 16, height: 16 }} />
                  ) : (
                    <UploadIcon
                      style={{ marginTop: -5, marginLeft: -3 }}
                      onClick={() => ref.current[index].click()}
                    />
                  )}
                  {state.isLoadingDeleteDocument &&
                  state.isLoadingDeleteIds.current.includes(doc.id) ? (
                    <CustomSpinner styles={{ width: 16, height: 16 }} />
                  ) : (
                    <DeleteIcon
                      onClick={() => state.handleDeleteDocument(doc.document.document.url, doc.id)}
                    />
                  )}
                </div>
              ))} */}
            </NewCard>
          </RenderConditional>

          <RenderConditional conditional={state.documents.length === 0}>
            <NewCard style={{ padding: 20 }}>
              <h1 className="message">Não há documentos disponíveis.</h1>
            </NewCard>
          </RenderConditional>
        </RenderConditional>
      </div>
    </div>
  );
}
