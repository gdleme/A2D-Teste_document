import { useState } from 'react';
import { toast } from 'react-toastify';

import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { useCities, useCountries, useStates } from '@/hooks/useAddress';
import { useGetFieldHistoryGovernance, useUpdateFieldHistory } from '@/hooks/useGovernances';
import { queryClient } from '@/providers';
import type { HistoryBranch } from '@/schemas/Governance';
import { EGovernanceCategories, EHistoryCategories } from '@/services/GovernanceService';
import { dateFormatted } from '@/utils';
import { cepFormatter } from '@/utils/cepFormatter';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

export const useBranchUpdate = (governanceId: string) => {
  const [showModal, setShowModal] = useState(false);
  const [historyBranch, setHistoryBranch] = useState({} as HistoryBranch);

  const { data: address = [], isLoading } = useGetFieldHistoryGovernance(
    EHistoryCategories.BRANCH,
    governanceId,
    {
      created_at: 'desc'
    }
  );

  const updateFieldHistory = useUpdateFieldHistory();
  const { data: cities = [] } = useCities();
  const { data: countries = [] } = useCountries();
  const { data: states = [] } = useStates(undefined);

  const columns: ResponsiveTableColumnsProps<HistoryBranch>[] = [
    {
      key: 'updated_at',
      label: 'Data',
      sortable: true,
      cell: (data) => dateFormatted(new Date(data['updated_at']))
    },
    {
      key: 'nire',
      label: 'NIRE',
      sortable: true
    },
    {
      key: 'cnpj',
      label: 'CNPJ',
      sortable: true,
      cell: (data) => (data['cnpj'] ? cnpjFormatter(data['cnpj']) : '#')
    },
    {
      key: 'street_address',
      label: 'Endereço',
      sortable: true
    },
    {
      key: 'complement',
      label: 'Complemento',
      sortable: true
    },
    {
      key: 'city.name',
      label: 'Cidade',
      sortable: true,
      cell: (data) => data['city']['name']
    },
    {
      key: 'state.name',
      label: 'Estado',
      sortable: true,
      cell: (data) => data['state']['name']
    },
    {
      key: 'country.name',
      label: 'País',
      sortable: true,
      cell: (data) => data['country']['name']
    },
    {
      key: 'zip_code',
      label: 'CEP',
      sortable: true,
      cell: (data) => cepFormatter(data['zip_code'])
    }
  ];

  function handleSelected(rowId: string) {
    setHistoryBranch(address.find((row) => rowId == row.id) ?? {});
  }

  function handleChange(key: string, value) {
    setHistoryBranch((prevState) => ({ ...prevState, [key]: value }));
  }

  function disabled() {
    if (historyBranch.zip_code?.replace(/\D/g, '').length !== 8) {
      return true;
    }

    if (!historyBranch.country?.id || !historyBranch.state?.id || !historyBranch.city?.id) {
      return true;
    }

    if (
      !historyBranch.created_at ||
      !historyBranch.street_address ||
      !historyBranch.complement ||
      !historyBranch.nire
    ) {
      return true;
    }

    return false;
  }

  function handleSubmit() {
    const data = { id: historyBranch['id'] };
    data['nire'] = historyBranch['nire'];

    data['city_id'] = historyBranch['city']['id'];

    data['complement'] = historyBranch['complement'];

    data['address'] = historyBranch['street_address'];

    data['operated_at'] = historyBranch['created_at'];

    data['zip_code'] = historyBranch['zip_code'].replace(/\D/g, '');

    updateFieldHistory.mutate(
      { governanceId, data, option: EGovernanceCategories.BRANCHES },
      {
        onSuccess: () => {
          setShowModal(false);

          queryClient.invalidateQueries(['branches', 'governance', governanceId]);
        },
        onError: () => {
          setShowModal(false);

          toast.error('Erro ao salvar a atualização da filial.');
        }
      }
    );
  }

  return {
    cities,
    states,
    countries,
    columns,
    disabled,
    showModal,
    setShowModal,
    handleChange,
    handleSubmit,
    data: address,
    handleSelected,
    historyBranch,
    setHistoryBranch,
    tableIsLoading: isLoading,
    isLoading: updateFieldHistory.isLoading,
    handleClear: () => setHistoryBranch({} as HistoryBranch)
  };
};
