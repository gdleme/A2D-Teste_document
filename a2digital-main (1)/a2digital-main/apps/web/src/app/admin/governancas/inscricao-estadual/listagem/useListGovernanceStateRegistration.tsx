import { AxiosError } from 'axios';
import moment from 'moment';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { RefreshIcon, StateRegistrationIcon, ViewIcon } from '@/components/Icon/Icons';
import type { AutocompleteOptionProps } from '@/components/Inputs/Autocomplete';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import {
  useCreateFieldHistoryStateRegistration,
  useGetGovernancesWithStateRegistration,
  useUpdateFieldHistoryStateRegistration,
  useUpdateGovernance
} from '@/hooks/useGovernances';
import { useSearchParamsHandler } from '@/hooks/useSearchParamsHandler';
import { queryClient } from '@/providers';
import type { GovernanceWithStateRegistration } from '@/schemas/Governance';
import { ROUTERS } from '@/schemas/Routes';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

const options = [
  { id: 'Habilitada', title: 'Habilitada' },
  { id: 'Desabilitada', title: 'Desabilitada' }
];

const defaultValue = {
  cnpj: null as AutocompleteOptionProps,
  title: null as AutocompleteOptionProps,
  status: null as AutocompleteOptionProps,
  company: null as AutocompleteOptionProps
};

export const useListGovernanceStateRegistration = () => {
  const router = useRouter();
  const [governanceId, setGovernanceId] = useState('');
  const [filters, setFilters] = useState(defaultValue);
  const [showConfirmCreateStateRegistrationModal, setShowConfirmCreateStateRegistrationModal] =
    useState(false);
  const [showConfirmUpdateStateRegistrationModal, setShowConfirmUpdateStateRegistrationModal] =
    useState(false);

  const searchParams = useSearchParams();
  const updateGovernance = useUpdateGovernance();
  const [selectedIds, setSelectedIds] = useState([]);
  const { updateSearchParams } = useSearchParamsHandler();
  const createFieldHistoryStateRegistration = useCreateFieldHistoryStateRegistration();
  const updateFieldHistoryStateRegistration = useUpdateFieldHistoryStateRegistration();
  const { data: governances = [], isLoading } = useGetGovernancesWithStateRegistration();

  function handleUpdateGovernance(governance: GovernanceWithStateRegistration) {
    updateGovernance.mutate(
      {
        id: governance.id,
        net_office_client_id: governance.company.id,
        is_active_state_registration: !governance.is_active_state_registration
      },
      {
        onSuccess: () => {
          toast.success('Inscrição Estadual desabilitada com sucesso!');

          queryClient.invalidateQueries(['governances', 'state-registration']);
        },
        onError: () => {
          toast.error('Erro ao desabilitar Inscrição Estadual.');
        }
      }
    );
  }

  const columns: ResponsiveTableColumnsProps<GovernanceWithStateRegistration>[] = [
    {
      key: 'cnpj',
      label: 'CNPJ',
      sortable: true,
      cell: (data) => cnpjFormatter(data['cnpj'])
    },
    {
      key: 'legal_name',
      label: 'Razão Social',
      sortable: true,
      cell: (data) => data['legal_name']
    },
    {
      key: 'status_state_registration',
      label: 'Status da Inscrição Estadual',
      sortable: true,
      cell: (data) => data['status_state_registration'] ?? '#'
    },
    {
      key: 'updated_at',
      label: 'Atualizado em',
      sortable: true,
      cell: (data) => moment(data['updated_at']).format('DD/MM/YYYY')
    },
    {
      key: 'actions',
      label: 'Ações',
      actions: [
        {
          key: 'disable',
          label: (data) =>
            data['is_active_state_registration'] ? 'Desabilitar IE' : 'Habilitar IE',
          icon: () => <StateRegistrationIcon />,
          action: (data) => {
            setGovernanceId(data['id']);

            if (data['is_active_state_registration']) {
              handleUpdateGovernance(data);
            } else {
              setShowConfirmCreateStateRegistrationModal(true);
            }
          }
        },
        {
          key: 'update',
          label: 'Atualizar',
          icon: () => <RefreshIcon />,
          action: (data) => {
            setGovernanceId(data['id']);

            setShowConfirmUpdateStateRegistrationModal(true);
          }
        },
        {
          key: 'view',
          label: 'Ver',
          icon: () => <ViewIcon />,
          action: (data) =>
            router.push(ROUTERS.GOVERNANCE.ADMIN_VIEW + '/' + data['id'] + '#inscricao-estadual')
        }
      ]
    }
  ];

  const statusMap = { Habilitada: true, Desabilitada: false };
  function handleChange(type: string, value: AutocompleteOptionProps) {
    setFilters((prevState) => ({ ...prevState, [type]: value }));

    updateSearchParams({ [type]: value?.title }, { scroll: false });
  }

  const filteredGovernances = governances.filter((governance) => {
    const matchesCompany = filters.company
      ? governance.company.name === filters.company?.title
      : true;
    const matchesLegalName = filters.title ? governance.legal_name === filters.title?.title : true;
    const matchesCnpj = filters.cnpj
      ? governance.cnpj.replace(/\D/g, '') === filters.cnpj?.title?.replace(/\D/g, '')
      : true;
    const matchesStatus = filters.status
      ? governance.is_active_state_registration === statusMap[filters.status?.title]
      : true;

    return matchesCompany && matchesLegalName && matchesCnpj && matchesStatus;
  });

  const companies = governances.reduce<{ id: string; title: string }[]>((acc, governance) => {
    if (!acc.some((item) => item.title === governance.company.name)) {
      acc.push({ id: governance.company.id, title: governance.company.name });
    }

    return acc;
  }, []);

  useEffect(() => {
    if (searchParams.get('company')) {
      const governance = governances.find(
        (item) => item.company.name === searchParams.get('company')
      );

      if (governance)
        setFilters((prev) => ({
          ...prev,
          company: { id: governance.company.id, title: governance.company.name }
        }));
    }

    if (searchParams.get('title')) {
      const governance = governances.find((item) => item.legal_name === searchParams.get('title'));

      if (governance)
        setFilters((prev) => ({
          ...prev,
          title: { id: governance.id, title: governance.legal_name }
        }));
    }

    if (searchParams.get('cnpj')) {
      const governance = governances.find(
        (item) => item.cnpj === searchParams.get('cnpj').replace(/\D/g, '')
      );

      if (governance)
        setFilters((prev) => ({
          ...prev,
          cnpj: { id: governance.id, title: cnpjFormatter(governance.cnpj) }
        }));
    }

    if (searchParams.get('status')) {
      const governance = governances.find((item) => item.cnpj === searchParams.get('status'));

      if (governance)
        setFilters((prev) => ({
          ...prev,
          status: { id: governance.id, title: governance.status_state_registration }
        }));
    }
  }, [governances]);

  function handleCreateSubmit() {
    createFieldHistoryStateRegistration.mutate(governanceId, {
      onSuccess: () => {
        setGovernanceId('');

        setShowConfirmCreateStateRegistrationModal(false);

        toast.success('Dados de inscrição estadual incluídos com sucesso.');
      },
      onError: (error: any) => {
        const errorMessage = error?.response?.data?.message ?? ''; // Evita undefined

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

  function handleUpdateSubmit() {
    updateFieldHistoryStateRegistration.mutate(governanceId, {
      onSuccess: () => {
        setGovernanceId('');

        setShowConfirmUpdateStateRegistrationModal(false);

        toast.success('Consulta realizada com sucesso.');
      },
      onError: () =>
        toast.error('Erro ao atualizar os dados de inscrição estadual. Tente novamente.')
    });
  }

  return {
    columns,
    filters,
    options,
    companies,
    isLoading,
    selectedIds,
    data: filteredGovernances,
    total: governances.length,
    showConfirmCreateStateRegistrationModal,
    showConfirmUpdateStateRegistrationModal,
    isLoadingCreateStateRegistration: createFieldHistoryStateRegistration.isLoading,
    isLoadingUpdateStateRegistration: updateFieldHistoryStateRegistration.isLoading,

    setSelectedIds,
    setShowConfirmUpdateStateRegistrationModal,
    setShowConfirmCreateStateRegistrationModal,

    handleChange,
    handleCreateSubmit,
    handleUpdateSubmit,

    legalNames: governances.map((item) => ({ id: item.id, title: item.legal_name })),
    cnpjs: governances.map((item) => ({ id: item.id, title: cnpjFormatter(item.cnpj) }))
  };
};
