import { useRouter } from 'next/navigation';
import type React from 'react';
import { useState } from 'react';

import { useCompanies } from '@/hooks/useCompany';
import { useCreateGovernance as useCreateGovernanceHook } from '@/hooks/useGovernances';
import { ROUTERS } from '@/schemas/Routes';
import type { IGovernanceService } from '@/services/GovernanceService';

interface CreateCorporateGovernanceData {
  id: string;
  legalName: string;
}

export const useCreateGovernance = () => {
  const router = useRouter();
  const [selected, setSelected] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const defaultValue = { document: '', company: null, mails: [], governanceParentCnpj: '' };
  const [successData, setSuccessData] = useState<CreateCorporateGovernanceData>();
  const [confirmCreateGovernanceModal, setConfirmCreateGovernanceModal] = useState(false);
  const [selectedInclude, setSelectedInclude] = useState<{ id: string; title?: string } | null>(
    null
  );
  const [form, setForm] = useState<{
    company: { id: string; name?: string };
    document: string;
    governanceParentCnpj: string;
    mails: string[];
  }>(defaultValue);

  const createGovernance = useCreateGovernanceHook();
  const { companies } = useCompanies({ enabled: true });

  function handleChangeCompany(value: { id: string; name?: string }) {
    setForm({ ...form, company: value });
  }

  function maskCnpj(value: string): string {
    const numericValue = value.replace(/\D/g, '');

    return numericValue
      .replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1/$2')
      .replace(/\/(\d{4})(\d)/, '/$1-$2')
      .replace(/(-\d{2})\d+?$/, '$1');
  }

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    if (name === 'document') {
      const maskedValue = maskCnpj(value);
      setForm({ ...form, document: maskedValue });
    } else if (name === 'governanceParentCnpj') {
      const maskedValue = maskCnpj(value);
      setForm({ ...form, governanceParentCnpj: maskedValue });
    } else {
      setForm({ ...form, [name]: value });
    }
  }

  function handleSubmit() {
    setErrorMessage('');

    const data = {} as IGovernanceService.CreateGovernanceBody;
    data['net_office_client_id'] = form.company.id;

    data['cnpj'] = form.document.replace(/\D/g, '');

    data['governance_parent_cnpj'] = form.governanceParentCnpj.replace(/\D/g, '');

    data['notification_recipients'] = form.mails;

    createGovernance.mutate(data, {
      onSuccess: (data) => {
        setSuccessData(data as unknown as CreateCorporateGovernanceData);

        setConfirmCreateGovernanceModal(false);
      },
      onError: (err) => {
        setConfirmCreateGovernanceModal(false);

        if (err['response']['status'] === 409) {
          setErrorMessage('O CNPJ informado é inválido ou já está cadastrado.');
        } else {
          setErrorMessage('Erro ao cadastrar governancia. Por favor, tente novamente mais tarde.');
        }
      }
    });
  }

  function handleOnChangeInclude(value: { id: string; title?: string }) {
    setSelectedInclude(value);

    router.push(`${ROUTERS.GOVERNANCE.ADMIN_INCLUDE}/${successData.id}?option=${value.id}`);
  }

  const includeOptions = [
    {
      id: 'status',
      title: 'Status'
    },
    {
      id: 'legal-name',
      title: 'Razão Social'
    },
    {
      id: 'share-capital',
      title: 'Capital Social'
    },
    {
      id: 'address',
      title: 'Endereço'
    },
    {
      id: 'company-type',
      title: 'Tipo Jurídico'
    },
    {
      id: 'nire',
      title: 'Nire'
    },
    {
      id: 'state-registration',
      title: 'Inscrição Estadual'
    },
    {
      id: 'social-object',
      title: 'Objeto Social'
    },
    {
      id: 'cnaes',
      title: 'CNAES'
    },
    {
      id: 'ownership-and-management',
      title: 'Titularidade e Gestão'
    },
    {
      id: 'branches',
      title: 'Filiais'
    },
    {
      id: 'licenses',
      title: 'Licenças e Alvarás'
    }
  ];

  function handleClean() {
    setErrorMessage('');

    setForm(defaultValue);

    setSelectedInclude(null);
  }

  function disabled() {
    if (!form.company?.id || form.document.length !== 18 || form.mails.length === 0) {
      return true;
    }

    if (selected && form.governanceParentCnpj.length !== 18) {
      return true;
    }

    return false;
  }

  return {
    form,
    selected,
    companies,
    successData,
    errorMessage,
    includeOptions,
    selectedInclude,

    setForm,
    setSelected,
    handleSubmit,
    handleInputChange,
    handleChangeCompany,
    handleOnChangeInclude,
    handleClean,
    confirmCreateGovernanceModal,
    setConfirmCreateGovernanceModal,
    isLoading: createGovernance.isLoading,
    disabled: disabled()
  };
};
