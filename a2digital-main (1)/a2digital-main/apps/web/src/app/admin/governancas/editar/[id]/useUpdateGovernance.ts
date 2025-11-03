import { useRouter } from 'next/navigation';
import type React from 'react';
import { useState } from 'react';

import { useCompanies } from '@/hooks/useCompany';
import { useUpdateGovernance as useUpdateGovernanceHook } from '@/hooks/useGovernances';
import { queryClient } from '@/providers';
import type { Governance } from '@/schemas/Governance';
import { ROUTERS } from '@/schemas/Routes';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

export const useUpdateGovernance = (governance: Governance) => {
  const router = useRouter();
  const { companies } = useCompanies({ enabled: true });
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [confirmUpdateGovernanceModal, setConfirmUpdateGovernanceModal] = useState(false);
  const [selectedInclude, setSelectedInclude] = useState<{ id: string; title?: string } | null>(
    null
  );
  const [successUpdateGovernance, setSuccessUpdateGovernance] = useState<{
    id: string;
    legalName: string;
  } | null>(null);

  const [form, setForm] = useState<{
    company: { id: string; name?: string };
    document: string;
    mails: string;
  }>({
    company: governance.company,
    document: cnpjFormatter(governance.cnpj),
    mails: governance.notification_recipients.map((email) => `"${email}"`).join(', ')
  });

  const updateGovernance = useUpdateGovernanceHook();

  function handleChangeCompany(data: { id: string; name?: string }) {
    setForm({ ...form, company: data });
  }

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit() {
    setErrorMessage('');

    const notificationRecipients = form.mails
      ? form.mails
          .trim()
          .replace(/["']/g, '')
          .split(',')
          .map((email) => email.trim())
      : [];

    updateGovernance.mutate(
      {
        id: governance.id,
        net_office_client_id: form.company.id,
        notification_recipients: notificationRecipients
      },
      {
        onSuccess: (data) => {
          queryClient.invalidateQueries(['governances']);

          setConfirmUpdateGovernanceModal(false);

          setSuccessUpdateGovernance({ id: data['id'], legalName: data['legal_name'] });
        },
        onError: () => {
          setConfirmUpdateGovernanceModal(false);

          setErrorMessage('Erro ao atualizar governancia. Por favor, tente novamente mais tarde.');
        }
      }
    );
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

    setForm({
      mails: '',
      company: governance.company,
      document: cnpjFormatter(governance.cnpj)
    });

    setSelectedInclude(null);
  }

  function handleOnChangeInclude(value: { id: string; title?: string }) {
    setSelectedInclude(value);

    router.push(
      `${ROUTERS.GOVERNANCE.ADMIN_INCLUDE}/${successUpdateGovernance.id}?option=${value.id}`
    );
  }

  return {
    form,
    companies,
    errorMessage,
    includeOptions,
    selectedInclude,
    successUpdateGovernance,
    confirmUpdateGovernanceModal,
    isLoading: updateGovernance.isLoading,

    handleClean,
    handleSubmit,
    handleInputChange,
    setSelectedInclude,
    handleChangeCompany,
    handleOnChangeInclude,
    setConfirmUpdateGovernanceModal,
    disabled: form.company?.id && form.document?.length === 18 && form.mails
  };
};
