import { useRef, useState } from 'react';
import { toast } from 'react-toastify';

import { useDownloadDocument } from '@/hooks/useDocuments';
import {
  useDeleteUserProject,
  useProjectByIdDashboard,
  useProjectByIdReports,
  useProjectByIdUsers,
  useShareProjectByUserEmail,
  useUpdateUseProject
} from '@/hooks/useProject';
import { useCreateReport, useDeleteReport, useReportsMutation } from '@/hooks/useReports';

import { useUser } from '@/hooks/useUser';
import { queryClient } from '@/providers';
import type { Project, ProjectReport } from '@/schemas';
import { downloadDocument } from '@/services/dashboardService';
import { dateFormatted } from '@/utils';
import { currencyFormatter } from '@/utils/currencyFormatter';
import { format } from 'date-fns';

type ShareForm = {
  name: string;
  email: string;
  message: string;
  role: string;
};

export const useViewOrderById = (project: Project['data']) => {
  const { user } = useUser();
  const reportIdRef = useRef('');
  const [tab, setTab] = useState('tab-1');
  const [hasFilter, setHasFilter] = useState(false);
  const closeIconRef = useRef<SVGSVGElement>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [options, setOptions] = useState<string[]>([]);
  const [report, setReport] = useState<ProjectReport | null>(null);
  const [isOpenReportsModal, setIsOpenReportsModal] = useState(false);
  const [filters, setFilters] = useState({ scopes: [], tasks: [] });
  const [showCancelModal, setShowCancelModal] = useState({ top: 0, left: 0 });
  const [sharedProjectModalOpen, setSharedProjectModalOpen] = useState(false);
  const [isOpenSuccessReportsModal, setIsOpenSuccessReportsModal] = useState(false);
  const [isOpenFiltersReportsModal, setIsOpenFiltersReportsModal] = useState(false);
  const [isOpenCreateFiltersReportsModal, setIsOpenCreateFiltersReportsModal] = useState(false);
  const [filterChart, setFilterChart] = useState<{
    startAt: string;
    endAt: string;
    serviceUF: string;
  }>(null);

  const deleteReport = useDeleteReport();
  const createReport = useCreateReport();
  const reportsMutations = useReportsMutation();
  const downloadDocumentOpen = useDownloadDocument();
  const deleteUseProject = useDeleteUserProject();
  const updateUserProject = useUpdateUseProject();
  const shareProjectByUserEmail = useShareProjectByUserEmail();
  const { isLoading: isLoadingReports, reports = [] } = useProjectByIdReports(project.id);
  const { dashboard } = useProjectByIdDashboard({
    id: project.id,
    endAt: filterChart ? filterChart.endAt : '',
    startAt: filterChart ? filterChart.startAt : '',
    serviceUF: filterChart ? filterChart.serviceUF : ''
  });
  const {
    usersProject,
    setUsersProject,
    isLoading: isLoadingUsersProject,
    refetch: refetchUsersProject
  } = useProjectByIdUsers(project.id);

  function handleMouseUpCapture() {
    setShowCancelModal({ top: 0, left: 0 });
  }

  function handleMouseDownCapture(e: React.MouseEvent<SVGSVGElement, MouseEvent>) {
    const { top, left } = e.currentTarget.getBoundingClientRect();
    setShowCancelModal({ top, left });
  }

  function toggleOptions(scopeId: string) {
    if (options.includes(scopeId)) {
      setOptions(options.filter((id) => id !== scopeId));
    } else {
      setOptions([...options, scopeId]);
    }
  }

  const scopes = project.scopes.map((item) => ({ id: item.id, title: item.title }));

  const tasks = project.scopes
    .flatMap((scope) => scope.tasks)
    .map((task) => ({
      id: task.id,
      title: task.title,
      status: task.status,
      serviceUF: task.service_uf
    }));

  const status = {
    OPEN: 'A iniciar',
    IN_PROGRESS: 'Em andamento',
    REJECTED: 'Indeferido',
    WAITING_FOR_CUSTOMER: 'Aguardando Cliente',
    COMPLETED: 'Concluído',
    SUSPENDED: 'Suspenso',
    CLOSED: 'Cancelado'
  };

  function calculateProjectPercentage(services: any[]) {
    const neutralStatuses = ['CLOSED', 'SUSPENDED', 'REJECTED', 'WAITING_FOR_CUSTOMER'];

    const activeServices = services.filter((s) => !neutralStatuses.includes(s.status));

    if (activeServices.length === 0) return 0;

    const weight = 100 / activeServices.length;

    let percentage = 0;

    for (const service of activeServices) {
      switch (service.status) {
        case 'COMPLETED':
          percentage += weight;
          break;
        case 'IN_PROGRESS':
          percentage += weight * 0.5;
          break;
        default:
          percentage += 0;
      }
    }

    return Math.min(percentage, 100);
  }

  const tasksList = project.scopes.flatMap((scope) => scope.tasks);

  const percentage = calculateProjectPercentage(tasksList);

  function handleDownloadDocuments(documents: { id: string; url: string }[]) {
    for (const document of documents) {
      downloadDocumentOpen.mutate(document.id);
    }
  }

  async function handleDownloadPDF() {
    const countTasksByServiceUF = (tasks: any[]) => {
      const counts = tasks.reduce(
        (acc, task) => {
          const uf = task.service_uf || 'N/A';
          acc[uf] = (acc[uf] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      );

      return Object.entries(counts)
        .map(([id, value]) => ({ id, value }))
        .sort((a, b) => a.id.localeCompare(b.id));
    };

    const open = project.scopes.reduce(
      (acc, scope) => acc + scope.tasks.filter((task) => task.status === 'OPEN').length,
      0
    );
    const inProgress = project.scopes.reduce(
      (acc, scope) => acc + scope.tasks.filter((task) => task.status === 'IN_PROGRESS').length,
      0
    );

    const rejected = project.scopes.reduce(
      (acc, scope) => acc + scope.tasks.filter((task) => task.status === 'REJECTED').length,
      0
    );

    const waitingForCustomer = project.scopes.reduce(
      (acc, scope) =>
        acc + scope.tasks.filter((task) => task.status === 'WAITING_FOR_CUSTOMER').length,
      0
    );

    const completed = project.scopes.reduce(
      (acc, scope) => acc + scope.tasks.filter((task) => task.status === 'COMPLETED').length,
      0
    );

    const suspended = project.scopes.reduce(
      (acc, scope) => acc + scope.tasks.filter((task) => task.status === 'SUSPENDED').length,
      0
    );

    const closed = project.scopes.reduce(
      (acc, scope) => acc + scope.tasks.filter((task) => task.status === 'CLOSED').length,
      0
    );

    const totalTasks =
      open + inProgress + waitingForCustomer + rejected + completed + suspended + closed;

    const statusMap = {
      OPEN: 'A Iniciar',
      IN_PROGRESS: 'Em Andamento',
      REJECTED: 'Indeferido',
      WAITING_FOR_CUSTOMER: 'Aguardando Cliente',
      COMPLETED: 'Concluído',
      SUSPENDED: 'Suspenso',
      CLOSED: 'Cancelado',
      ELABORATION: 'Em Andamento',
      OPENING: 'A Iniciar',
      CONCLUSION: 'Concluído'
    };

    reportsMutations.mutate({
      type: 'PDF|VIEW',
      data: {
        projectTitle: project.title,
        commercialTicket: project.comercial_ticket,
        createdAt: format(new Date(), 'dd/MM/yyyy'),
        totalTasks: totalTasks,
        graphicTasks: [
          open,
          inProgress,
          waitingForCustomer,
          rejected,
          completed,
          suspended,
          closed
        ],
        graphicTasksPeriod: [
          dashboard?.tasks_by_date?.open || 0,
          dashboard?.tasks_by_date?.in_progress || 0,
          dashboard?.tasks_by_date?.waiting_for_customer || 0,
          dashboard?.tasks_by_date?.rejected || 0,
          dashboard?.tasks_by_date?.completed || 0,
          dashboard?.tasks_by_date?.suspended || 0,
          dashboard?.tasks_by_date?.closed || 0
        ],
        graphicTasksServiceUF: countTasksByServiceUF(
          project.scopes.flatMap((scope) => scope.tasks)
        ),
        commercialData:
          project.commercials.length > 0
            ? project.commercials.map((item) => ({
                proposal: item.proposal,
                name: item.name,
                email: item.email,
                approvedAt: format(new Date(item.approved_at), 'dd/MM/yyyy'),
                totalValue: currencyFormatter(Number(item?.total_value || 0)),
                document: item.document_url
              }))
            : [],
        operationalData:
          (await Promise.all(
            project.scopes.map(async (scope) => {
              return {
                title: scope.title,
                tasks: await Promise.all(
                  scope.tasks.map(async (task) => {
                    return {
                      title: task.title,
                      pendencies: await Promise.all(
                        task.task_pendencies.map(async (pendency) => {
                          let documentUrl = null;

                          if (pendency.documents.length) {
                            const document = await downloadDocument(pendency.documents[0].id);
                            if (document) {
                              documentUrl = document;
                            }
                          }

                          return {
                            title: pendency.title || '',
                            protocol: pendency.protocol || '',
                            status: statusMap[pendency.status],
                            approvalDate: dateFormatted(new Date(pendency.created_at)),
                            document: documentUrl
                          };
                        })
                      )
                    };
                  })
                )
              };
            })
          )) || [],
        financeData: [],
        noteDebitData: []
      }
    });
  }

  function handleShareProjectSubmit(form: ShareForm) {
    const data = {
      name: form.name,
      email: form.email,
      message: form.message,
      projectRole: form.role,
      projectId: project.id
    };

    shareProjectByUserEmail.mutate(data, {
      onSuccess: () => {
        refetchUsersProject();
        setSharedProjectModalOpen(false);
        toast.success('Projeto compartilhado com sucesso!');
      }
    });
  }

  function handleDeleteUserProject(userId: string) {
    deleteUseProject.mutate(
      { userId: userId, projectId: project.id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries(['projects', project.id, 'users']);
        }
      }
    );
  }

  function handleConfirmReportDelete() {
    deleteReport.mutate(reportIdRef.current, {
      onSuccess: () => {
        reportIdRef.current = '';
        setIsOpenReportsModal(false);
        setIsOpenSuccessReportsModal(true);
      }
    });
  }

  function handleChangeUserProject(key: string, value: any, index: number, id: string) {
    setUsersProject((prev) =>
      prev.map((user, i) => (i === index ? { ...user, [key]: value } : user))
    );

    const userProject = usersProject[index];
    const role = key === 'role' ? value : userProject.role;
    const reports = key === 'can_generate_reports' ? value : userProject.can_generate_reports;

    updateUserProject.mutate({
      userId: id,
      role: role,
      projectId: project.id,
      can_generate_reports: reports
    });
  }

  const reportStatusMap = {
    ERROR: 'Erro',
    PENDING: 'Pendente',
    PROCESSING: 'Programado',
    COMPLETED: 'Concluído',
    DELETED: 'Cancelado',
    FINISHED: 'Finalizado'
  };

  const reportRecurringMap = {
    DAILY: 'Evento Diario',
    WEEKLY: 'Evento Semanal',
    MONTHLY: 'Evento Mensal',
    YEARLY: 'Evento Anual'
  };

  function handleToggleFilter() {
    if (hasFilter) {
      setFilters({ tasks: [], scopes: [] });
    }
    setHasFilter(!hasFilter);
  }

  function handleCreateReportSubmit(data: any) {
    const projectId = project.id;
    const companyId = project.company.id;

    createReport.mutate(
      {
        emails: data.emails,
        message: data.message,
        filters: {
          states: [],
          cities: [],
          status: [],
          squadIds: [],
          protocolIds: [],
          projectEndAt: '',
          projectStartAt: '',
          paymentMethodIds: [],
          companyIds: [companyId],
          projectIds: [projectId],
          taskIds: filters.tasks.map((item) => item.id) || [],
          scopeIds: filters.scopes.map((item) => item.id) || []
        },
        scheduling: { ...data.scheduling, TYPE: 'PDF' }
      },
      {
        onSuccess: () => {
          setHasFilter(false);
          setFilters({ tasks: [], scopes: [] });
          setIsOpenCreateFiltersReportsModal(false);
          toast.success('Relatório criado com sucesso!');
          queryClient.invalidateQueries(['projects', project.id, 'reports']);
        }
      }
    );
  }

  const userProjectRole = usersProject.find((item) => item.user_id === user?.id)?.role;

  const handleDownloadDocument = (protocol: string) => {
    const taskPendencies = project.scopes.flatMap((scope) =>
      scope.tasks.flatMap((task) => task.task_pendencies)
    );

    const taskPendency = taskPendencies.find((item) => item.protocol === protocol);

    if (taskPendency?.documents?.length) {
      downloadDocumentOpen.mutate(taskPendency.documents[0].id);
    }
  };

  return {
    tab,
    tasks,
    scopes,
    status,
    options,
    report,

    filters,
    hasFilter,
    setFilters,
    dashboard,
    percentage,
    showFilters,
    usersProject,
    filterChart,
    closeIconRef,
    setFilterChart,
    userProjectRole,
    setHasFilter,
    setUsersProject,
    showCancelModal,
    isLoadingReports,
    isOpenReportsModal,
    isLoadingUsersProject,
    sharedProjectModalOpen,
    isOpenSuccessReportsModal,
    isOpenFiltersReportsModal,
    isOpenCreateFiltersReportsModal,
    isLoadingCreateReport: createReport.isLoading,
    isLoadingDeleteReport: deleteReport.isLoading,
    isLoadingSharedUserProject: shareProjectByUserEmail.isLoading,

    reportStatusMap,
    reportRecurringMap,

    setTab,
    setReport,
    reportIdRef,
    setShowFilters,
    setIsOpenReportsModal,
    setSharedProjectModalOpen,
    setIsOpenSuccessReportsModal,
    setIsOpenFiltersReportsModal,
    setIsOpenCreateFiltersReportsModal,

    toggleOptions,
    handleDownloadPDF,
    handleToggleFilter,
    handleCreateReportSubmit,
    handleMouseUpCapture,
    handleMouseDownCapture,
    handleChangeUserProject,
    handleDownloadDocument,
    handleDownloadDocuments,
    handleDeleteUserProject,
    handleShareProjectSubmit,
    handleConfirmReportDelete,
    taskIds: filters.tasks.map((item) => item.id),
    scopeIds: filters.scopes.map((item) => item.id),
    hasReport:
      userProjectRole === 'VISITOR'
        ? usersProject?.find((item) => item.user_id === user?.id)?.can_generate_reports
        : true,
    reports:
      userProjectRole === 'VISITOR'
        ? reports.filter((item) => item.created_by_id === user?.id)
        : reports
  };
};
