'use client';
import { CloseIcon } from '@/assets/svgs/close-icon';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';
import { useRef, useState } from 'react';
import { Table, Tbody, Td, Th, Thead, Tr } from 'react-super-responsive-table';
import 'react-super-responsive-table/dist/SuperResponsiveTableStyle.css';
import './styles.css';
import { RenderConditional } from '@/components';
import { ConfirmDeleteReportModal } from '@/components/Modals/ConfirmDeleteReportModal';
import { SuccessReportsModal } from '@/components/Modals/SuccessReportsModal';
import { ViewFiltersOrderModal } from '@/components/Modals/ViewFiltersOrderModal';
import { CustomSpinner } from '@/components/Spinner';
import { useDeleteReport } from '@/hooks/useReports';
import { useUserReports } from '@/hooks/useUser';
import type { ProjectReport } from '@/schemas';
import { dateFormatted } from '@/utils';

export default function () {
  const closeIconRef = useRef();
  const reportIdRef = useRef('');
  const { reports, isLoading } = useUserReports();

  const deleteReport = useDeleteReport();
  const [report, setReport] = useState<ProjectReport | null>(null);
  const [isOpenReportsModal, setIsOpenReportsModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState({ top: 0, left: 0 });
  const [isOpenSuccessReportsModal, setIsOpenSuccessReportsModal] = useState(false);

  function handleMouseUpCapture() {
    setShowCancelModal({ top: 0, left: 0 });
  }

  function handleMouseDownCapture(e: React.MouseEvent<SVGSVGElement, MouseEvent>) {
    const { top, left } = e.currentTarget.getBoundingClientRect();
    setShowCancelModal({ top, left });
  }

  const reportStatusMap = {
    ERROR: 'Erro',
    PENDING: 'Pendente',
    PROCESSING: 'Programado',
    COMPLETED: 'Concluído',
    DELETED: 'Cancelado',
    FINISHED: 'Finalizado'
  };

  function handleConfirmReportDelete() {
    deleteReport.mutate(reportIdRef.current, {
      onSuccess: () => {
        reportIdRef.current = '';
        setIsOpenReportsModal(false);
        setIsOpenSuccessReportsModal(true);
      }
    });
  }

  return (
    <NewContainerLayout>
      <NewCard>
        <NewTitle>Lista de exportação</NewTitle>
        <NewDescription>
          Nesta área são relacionados os relatórios com agendamentos programados.
        </NewDescription>
      </NewCard>

      <NewCard
        className="orders-reports-content"
        style={{ padding: 20, maxHeight: '75vh', overflowY: 'auto' }}
      >
        <Table>
          <Thead>
            <Tr>
              <Th className="text-left">Nome do relatório</Th>
              <Th>Filtros Aplicados</Th>
              <Th>Último envio</Th>
              <Th>Próxima Ocorrência</Th>
              <Th>Encerramento</Th>
              <Th>Status</Th>
              <Th>Ação</Th>
            </Tr>
          </Thead>
          <Tbody>
            <RenderConditional conditional={!isLoading && reports.length > 0}>
              {reports.map((report) => (
                <Tr key={report.id}>
                  <Td className="text-left">{report?.scheduling?.NAME ?? ''}</Td>
                  <Td className="underline cursor-pointer" onClick={() => setReport(report)}>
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
                    {reportStatusMap[report.status] || 'Error status'}
                  </Td>
                  <Td>
                    <RenderConditional conditional={report.status !== 'DELETED'}>
                      <CloseIcon
                        ref={closeIconRef}
                        className="cursor-pointer"
                        onMouseLeave={handleMouseUpCapture}
                        onMouseOver={handleMouseDownCapture}
                        onClick={() => {
                          reportIdRef.current = report.id;
                          setIsOpenReportsModal(true);
                        }}
                      />
                    </RenderConditional>
                  </Td>
                </Tr>
              ))}
            </RenderConditional>

            <RenderConditional conditional={isLoading}>
              <Tr>
                <Td colSpan={8}>
                  <div className="flex justify-center items-center" style={{ height: 40 }}>
                    <CustomSpinner />
                  </div>
                </Td>
              </Tr>
            </RenderConditional>

            <RenderConditional conditional={reports.length === 0 && !isLoading}>
              <Tr>
                <Td colSpan={8} className="align-center">
                  Nenhum item encontrado
                </Td>
              </Tr>
            </RenderConditional>
          </Tbody>
        </Table>
      </NewCard>

      <RenderConditional conditional={showCancelModal.left !== 0 && showCancelModal.top !== 0}>
        <div
          style={{ top: showCancelModal.top - 5, left: showCancelModal.left - 130 }}
          className="orders-viewer-members-table flex items-center justify-center"
        >
          Cancelar Envio
        </div>
      </RenderConditional>

      <ConfirmDeleteReportModal
        open={isOpenReportsModal}
        isLoading={deleteReport.isLoading}
        onSubmit={handleConfirmReportDelete}
        onClose={() => setIsOpenReportsModal(false)}
      />
      <SuccessReportsModal
        open={isOpenSuccessReportsModal}
        onClose={() => setIsOpenSuccessReportsModal(false)}
      />

      <ViewFiltersOrderModal
        data={report?.filters}
        open={report !== null}
        onClose={() => setReport(null)}
      />
    </NewContainerLayout>
  );
}
