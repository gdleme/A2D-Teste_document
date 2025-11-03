import { DownloadIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { useCities, useCountries, useStates } from '@/hooks/useAddress';
import {
  useGetFieldHistoryGovernance,
  useHistoryGovernanceDocumentDownload,
  useUpdateFieldHistory
} from '@/hooks/useGovernances';
import { queryClient } from '@/providers';
import type { HistoryAddress } from '@/schemas/Governance';
import { EGovernanceCategories, EHistoryCategories } from '@/services/GovernanceService';
import { dateFormatted } from '@/utils';
import { cepFormatter } from '@/utils/cepFormatter';
import { useState } from 'react';
import { toast } from 'react-toastify';

export const useAddressUpdate = (governanceId: string, cnpj: string) => {
  const [showModal, setShowModal] = useState(false);
  const [historyAddress, setHistoryAddress] = useState({} as HistoryAddress);

  const { data: address = [], isLoading } = useGetFieldHistoryGovernance(
    EHistoryCategories.ADDRESS,
    governanceId,
    {
      created_at: 'desc'
    }
  );

  const updateFieldHistory = useUpdateFieldHistory();
  const { data: cities = [] } = useCities();
  const { data: countries = [] } = useCountries();
  const { data: states = [] } = useStates(historyAddress?.country?.id);

  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload('');

  const handleDownloadDocuments = async (row: HistoryAddress) => {
    historyGovernanceDocumentDownload.mutate({
      cnpj: cnpj,
      documentId: row.document.idNav,
      category: EHistoryCategories.SHARE_CAPITAL
    });
  };

  const columns: ResponsiveTableColumnsProps<HistoryAddress>[] = [
    {
      key: 'updated_at',
      label: 'Data',
      sortable: true,
      cell: (data) => dateFormatted(new Date(data['updated_at']))
    },
    {
      key: 'street_address',
      label: 'Logradouro e Nº',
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
    },
    {
      key: 'actions',
      label: 'Ações',
      sortable: false,
      actions: [
        {
          key: 'download',
          label: 'Downloads',
          icon: () => <DownloadIcon />,
          action: handleDownloadDocuments,
          visible: (row) => row.document !== null
        }
      ]
    }
  ];

  function handleSelected(rowId: string) {
    setHistoryAddress(address.find((row) => rowId == row.id) ?? {});
  }

  function handleChange(key: string, value) {
    setHistoryAddress((prevState) => ({ ...prevState, [key]: value }));
  }

  function disabled() {
    if (
      !historyAddress.street_address ||
      !historyAddress.operated_at ||
      !historyAddress.state?.id ||
      !historyAddress.city?.id ||
      !historyAddress.country?.id ||
      !historyAddress.complement ||
      !historyAddress.zip_code
    ) {
      return true;
    }

    return false;
  }

  function handleSubmit() {
    const data = {
      id: historyAddress['id'],
      address: historyAddress['street_address'],
      complement: historyAddress['complement']
    };
    data['city_id'] = historyAddress['city']['id'];
    data['operated_at'] = historyAddress['operated_at'];
    data['zip_code'] = historyAddress['zip_code'].replace(/\D/g, '');

    updateFieldHistory.mutate(
      { governanceId, data, option: EGovernanceCategories.ADDRESS },
      {
        onSuccess: () => {
          setShowModal(false);
          queryClient.invalidateQueries(['addresses', 'governance', governanceId]);
        },
        onError: () => {
          setShowModal(false);
          toast.error('Erro ao salvar a atualização do Endereço.');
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
    historyAddress,
    tableIsLoading: isLoading,
    setHistoryAddress,
    isLoading: updateFieldHistory.isLoading,
    handleClear: () => setHistoryAddress({} as HistoryAddress)
  };
};
