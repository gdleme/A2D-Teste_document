import moment from 'moment';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';

import * as Styled from './styles';

import {
  AddIcon,
  DeleteIcon,
  IncludeIcon,
  StateRegistrationIcon,
  ViewIcon
} from '@/components/Icon/Icons';
import { CustomSpinner } from '@/components/Spinner';
import { Status } from '@/components/Status';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import {
  useCreateFieldHistoryStateRegistration,
  useDeleteGovernance,
  useGovernances,
  useUpdateGovernance
} from '@/hooks/useGovernances';
import { useSearchParamsHandler } from '@/hooks/useSearchParamsHandler';
import { queryClient } from '@/providers';
import type { ListGovernance } from '@/schemas/Governance';
import { ROUTERS } from '@/schemas/Routes';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

interface Selected {
  id: string;
  title?: string;
}

export const useListGovernance = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [governanceIds, setGovernanceIds] = useState([]);
  const [search, setSearch] = useState<Selected | null>(null);
  const [selectedIncludeId, setSelectedIncludeId] = useState('');
  const [selectOptions, setSelectOptions] = useState<Selected[]>([]);
  const [governance, setGovernance] = useState<ListGovernance | null>(null);
  const [option, setOption] = useState<'NONE' | 'UPDATE' | 'INCLUDE'>('NONE');
  const [selectedCompany, setSelectedCompany] = useState<Selected | null>(null);
  const [isLoadingUpdateGovernances, setIsLoadingUpdateGovernances] = useState(false);
  const [modalPosition, setModalPosition] = useState<{ top: number; left: number }>(null);
  const [isDeleteConfirmationModalOpen, setDeleteConfirmationModalOpen] = useState(false);
  const [registrationOption, setRegistrationOption] = useState<{ id: string; value: boolean }>(
    null
  );
  const [showConfirmCreateStateRegistrationModal, setShowConfirmCreateStateRegistrationModal] =
    useState(false);

  const deleteGovernance = useDeleteGovernance();
  const updateGovernance = useUpdateGovernance();
  const { governances, isLoading } = useGovernances({});
  const { updateSearchParams } = useSearchParamsHandler();
  const [selectedLegalName, setSelectedLegalName] = useState<Selected | null>(null);
  const createFieldHistoryStateRegistration = useCreateFieldHistoryStateRegistration();

  const statusVariant = {
    Ativa: 'primary',
    Inapta: 'disabled',
    Suspensa: 'off',
    Baixada: 'secondary',
    Nula: 'null',
    'Ativa Não Regular': 'primary'
  };

  function handleUpdateGovernance(governance: ListGovernance) {
    updateGovernance.mutate(
      {
        id: governance.id,
        net_office_client_id: governance.company.id,
        is_active_state_registration: !governance.is_active_state_registration
      },
      {
        onSuccess: () => {
          toast.success('Inscrição Estadual desabilitada com sucesso!');

          queryClient.invalidateQueries(['governances']);
        },
        onError: () => {
          toast.error('Erro ao desabilitar Inscrição Estadual.');
        }
      }
    );
  }

  const styles = { width: 10, height: 10, marginLeft: -35 };

  const columns: ResponsiveTableColumnsProps<ListGovernance>[] = [
    {
      key: 'cnpj',
      label: 'CNPJ',
      sortable: true,
      filter: true,
      renderCell: (data) => (
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Styled.Status $isActive={data['is_active']} />
          {cnpjFormatter(data['cnpj'])}
        </div>
      )
    },
    {
      key: 'legal_name',
      label: 'Razão Social',
      sortable: true,
      filter: true
    },
    {
      filter: true,
      sortable: true,
      label: 'CNPJ Matriz',
      key: 'governance_parent.cnpj',
      cell: (data) =>
        data['governance_parent'] ? cnpjFormatter(data['governance_parent']['cnpj']) : '—'
    },
    {
      key: 'created_at',
      label: 'Criação',
      sortable: true,
      cell: (data) => moment(data['created_at']).format('DD/MM/YYYY')
    },
    {
      key: 'updated_at',
      label: 'Atualização',
      sortable: true,
      cell: (data) => moment(data['updated_at']).format('DD/MM/YYYY')
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      renderCell: ({ status }) => (
        <div style={{ width: 120 }}>
          <Status variant={statusVariant[status]} children={status} />
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Ações',
      actions: [
        {
          key: 'include',
          label: 'Incluir Dados',
          icon: () => <AddIcon />,
          action: (data, value: { left: number; top: number }) => {
            setOption('INCLUDE');

            if (data.is_active_municipal_registration) {
              setRegistrationOption({ id: data.id, value: true });
            } else {
              setSelectOptions([]);
            }

            setModalPosition(value);

            setSelectedIncludeId(data.id);
          }
        },
        {
          key: 'document',
          icon: () => <StateRegistrationIcon />,
          label: (data) =>
            data['is_active_state_registration'] ? 'Desabilitar IE' : 'Habilitar IE',
          action: (data) => {
            if (data.is_active_state_registration) {
              handleUpdateGovernance(data);
            } else {
              setGovernance(data);

              setShowConfirmCreateStateRegistrationModal(true);
            }
          }
        },
        {
          key: 'include2',
          icon: () =>
            updateGovernance.isLoading ? (
              <CustomSpinner styles={styles} />
            ) : (
              <StateRegistrationIcon />
            ),
          label: (data) =>
            data['is_active_municipal_registration'] ? 'Desabilitar IM' : 'Habilitar IM',
          action: (data, value: { left: number; top: number }) => {
            return new Promise<void>((resolve) => {
              setOption('INCLUDE');

              setSelectedIncludeId(data.id);

              if (data.is_active_municipal_registration && !updateGovernance.isLoading) {
                updateGovernance.mutate(
                  {
                    id: data.id,
                    net_office_client_id: data.company.id,
                    is_active_municipal_registration: !data.is_active_municipal_registration
                  },
                  {
                    onSuccess: () => {
                      resolve();

                      setRegistrationOption(null);

                      toast.success('Inscrição Municipal desabilitada com sucesso!');
                    }
                  }
                );
              } else {
                updateGovernance.mutate(
                  {
                    id: data.id,
                    net_office_client_id: data.company.id,
                    is_active_municipal_registration: !data.is_active_municipal_registration
                  },
                  {
                    onSuccess: () => {
                      setRegistrationOption({ id: data.id, value: true });

                      setSelectOptions((prev) => [
                        ...prev,
                        { id: 'municipal-registration', title: 'Inscrição Municipal' }
                      ]);

                      resolve();

                      setModalPosition(value);

                      toast.success('Inscrição Municipal habilitada com sucesso!');
                    }
                  }
                );
              }
            });
          }
        },
        // {
        //   key: 'update',
        //   label: 'Editar Dados',
        //   icon: () => <EditIcon />,
        //   action: (data, value: { left: number; top: number }) => {
        //     setOption('UPDATE');
        //
        //     setSelectOptions([]);
        //
        //     setModalPosition(value);
        //
        //     setSelectedIncludeId(data.id);
        //   }
        // },
        {
          key: 'view',
          label: 'Ver',
          icon: () => <ViewIcon />,
          action: (data) => router.push(ROUTERS.GOVERNANCE.ADMIN_VIEW + '/' + data.id)
        },
        {
          key: 'update',
          label: 'Editar Governança',
          icon: () => <IncludeIcon />,
          action: (data) => router.push(ROUTERS.GOVERNANCE.UPDATE + '/' + data['id'])
        },
        {
          key: 'delete',
          label: 'Excluir',
          icon: () => <DeleteIcon />,
          action: (data) => {
            setGovernance(data);

            setDeleteConfirmationModalOpen(true);
          }
        }
      ]
    }
  ];
  const companies = [];

  governances.forEach((item) => {
    if (!companies.some((company) => company.title === item.company.name)) {
      companies.push({ id: item.company.id, title: item.company.name });
    }
  });

  function handleSelectedCompany(value: Selected) {
    setSelectedCompany(value);

    updateSearchParams({ company: value?.title }, { scroll: false });
  }
  function handleSelectedLegalName(value: Selected) {
    setSelectedLegalName(value);

    updateSearchParams({ 'legal-name': value?.title }, { scroll: false });
  }

  function toggleSelect(item: { id: string; title: string; showForm: boolean }) {
    if (option === 'UPDATE') {
      return router.push(
        `${ROUTERS.LIST_GOVERNANCE}/update/${selectedIncludeId}?option=${item.id}`
      );
    } else {
      setSelectOptions((prevOptions) => {
        if (prevOptions.some((option) => option.id === item.id)) {
          return prevOptions.filter((option) => option.id !== item.id);
        }

        return [...prevOptions, item];
      });
    }
  }

  const refOption = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (refOption.current) {
      const { bottom, height } = refOption.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      if (bottom > viewportHeight) {
        setModalPosition({ top: modalPosition.top - height + 200, left: modalPosition.left });
      }
    }
  }, [modalPosition]);

  useEffect(() => {
    if (searchParams.get('legal-name')) {
      const governance = governances.find(
        (item) => item.legal_name === searchParams.get('legal-name')
      );

      if (governance) {
        setSelectedLegalName({ id: governance.id, title: governance.legal_name });
      }
    }

    if (searchParams.get('company')) {
      const governance = governances.find(
        (item) => item.company.name === searchParams.get('company')
      );

      if (governance) {
        setSelectedCompany({ id: governance.company.id, title: governance.company.name });
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (refOption.current && !refOption.current.contains(event.target as Node)) {
        setSelectOptions([]);

        setModalPosition(null);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [searchParams, governances]);

  function handleSelectSubmit() {
    if (selectOptions.length && selectedIncludeId) {
      const options = selectOptions.map((item) => `option=${item.id}`).join('&');

      return router.push(`${ROUTERS.GOVERNANCE.ADMIN_INCLUDE}/${selectedIncludeId}?${options}`);
    }
  }

  function handleDelete() {
    deleteGovernance.mutate(governance.id, {
      onSuccess: () => {
        setDeleteConfirmationModalOpen(false);

        queryClient.invalidateQueries(['governances']).then();
      }
    });
  }

  const governanceIncludeOptions = [
    {
      id: 'legal-name',
      title: 'Razão Social e Status do CNPJ',
      showForm: false
    },
    {
      id: 'share-capital',
      title: 'Capital Social',
      showForm: false
    },
    {
      id: 'address',
      title: 'Endereço',
      showForm: false
    },
    {
      id: 'company-type',
      title: 'Tipo Jurídico',
      showForm: false
    },
    {
      id: 'nire',
      title: 'Nire',
      showForm: false
    },
    {
      id: 'municipal-registration',
      title: 'Inscrição Municipal',
      showForm: false
    },
    {
      id: 'social-object',
      title: 'Objeto Social',
      showForm: false
    },
    {
      id: 'cnaes',
      title: 'CNAES',
      showForm: false
    },
    {
      id: 'ownership-and-management',
      title: 'Titularidade e Gestão',
      showForm: false
    },
    {
      id: 'branches',
      title: 'Filiais',
      showForm: false
    },
    {
      id: 'licenses',
      title: 'Licenças e Alvarás',
      showForm: false
    }
  ]
    .filter((item) => (option === 'UPDATE' ? !['municipal-registration'].includes(item.id) : true))
    .filter(
      (option) =>
        !['municipal-registration'].includes(option.id) ||
        registrationOption?.id === selectedIncludeId
    );

  const filteredGovernances = governances.filter((governance) => {
    const matchesCompany = selectedCompany
      ? governance.company.name === selectedCompany?.title
      : true;
    const matchesLegalName = selectedLegalName
      ? governance.legal_name === selectedLegalName?.title
      : true;
    const matchesCnpj = search
      ? governance.cnpj.replace(/\D/g, '') === search?.title?.replace(/\D/g, '')
      : true;
    const matchesParentCnpj = search
      ? governance.governance_parent?.cnpj?.replace(/\D/g, '') === search?.title?.replace(/\D/g, '')
      : true;

    return matchesCompany && matchesLegalName && (matchesCnpj || matchesParentCnpj);
  });

  async function handleDisabledGovernance() {
    setIsLoadingUpdateGovernances(true);

    const filteredGovernance = governances.filter((item) => governanceIds.includes(item.id));

    try {
      await Promise.all(
        filteredGovernance.map(async (governance) => {
          try {
            await updateGovernance.mutateAsync({
              id: governance.id,
              is_active: !governance.is_active,
              notification_recipients: [],
              net_office_client_id: governance.company.id
            });
          } catch (error) {
            toast.error(`Erro ao atualizar governance ${governance.id}:`, error);
          }
        })
      );
    } catch (error) {
      console.error('Erro geral ao atualizar governances:', error);
    }

    setGovernanceIds([]);

    setIsLoadingUpdateGovernances(false);
  }

  function handleCreateStateRegistrationSubmit() {
    createFieldHistoryStateRegistration.mutate(governance?.id, {
      onSuccess: () => {
        setGovernance(null);

        setShowConfirmCreateStateRegistrationModal(false);

        toast.success('Dados de inscrição estadual incluídos com sucesso.');
      },
      onError: (error: any) => {
        const errorMessage = error?.response?.data?.message ?? '';

        if (error?.response?.status === 400) {
          return toast.error('O CNPJ informado não possui Inscrição estadual cadastrada.');
        }

        if (errorMessage.includes('State registration not found')) {
          return toast.error('O CNPJ informado não possui Inscrição estadual cadastrada.');
        }

        toast.error('Erro ao incluir os dados de inscrição estadual. Tente novamente.');
      }
    });
  }

  return {
    search,
    option,
    columns,
    companies,
    isLoading,
    refOption,
    governance,
    governanceIds,
    selectOptions,
    modalPosition,
    deleteGovernance,
    selectedCompany,
    selectedLegalName,
    governanceIncludeOptions,
    isDeleteConfirmationModalOpen,
    totalGovernance: governances.length,
    showConfirmCreateStateRegistrationModal,
    isLoadingCreateStateRegistration: createFieldHistoryStateRegistration.isLoading,

    setSearch,
    toggleSelect,
    setGovernanceIds,
    handleSelectSubmit,
    setSelectedCompany,
    setSelectedLegalName,
    setDeleteConfirmationModalOpen,
    setShowConfirmCreateStateRegistrationModal,

    handleDelete,
    handleSelectedCompany,
    handleSelectedLegalName,
    handleDisabledGovernance,
    isLoadingUpdateGovernances,
    governances: filteredGovernances,
    handleCreateStateRegistrationSubmit,
    isLoadingDelete: deleteGovernance.isLoading,
    legalNames: governances.map((item) => ({ id: item.id, title: item.legal_name })),
    cnpjs: governances.map((item) => ({ id: item.id, title: cnpjFormatter(item.cnpj) }))
  };
};
