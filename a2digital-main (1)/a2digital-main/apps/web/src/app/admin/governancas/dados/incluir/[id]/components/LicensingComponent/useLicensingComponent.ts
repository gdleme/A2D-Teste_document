import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { useHistoryGovernanceLicense } from '@/hooks/useGovernances';
import { useListLicenseTypes } from '@/hooks/useLicenseType';
import type { Governance } from '@/schemas/Governance';

const quantityOptions = [
  { id: '1', title: '1' },
  { id: '2', title: '2' },
  { id: '3', title: '3' },
  { id: '4', title: '4' },
  { id: '5', title: '5' },
  { id: '6', title: '6' },
  { id: '7', title: '7' },
  { id: '8', title: '8' },
  { id: '9', title: '9' },
  { id: '10', title: '10' }
];

const defaultValue = {
  files: [],
  selected: false,
  expiredAt: null,
  operatedAt: new Date(),
  license: null as { id: string; title?: string }
};

export const useLicensingComponent = (governance: Governance) => {
  const [forms, setForms] = useState([defaultValue]);
  const [showModal, setShowModal] = useState<{ id: number; value: boolean } | null>(null);
  const [success, setSuccess] = useState<{ id: number; value: boolean; success?: boolean }[]>([]);
  const [quantity, setQuantity] = useState<{ id: string; title?: string }>({ id: '1', title: '1' });

  const historyGovernanceLicense = useHistoryGovernanceLicense();
  const { data: licenses } = useListLicenseTypes({ page: 1, limit: 9999 });

  useEffect(() => {
    const numForms = Number.parseInt(quantity?.id, 10);

    if (numForms) {
      setForms((prevForms) => {
        const updatedForms = [...prevForms];
        while (updatedForms.length < numForms) {
          updatedForms.push({ ...defaultValue });
        }
        updatedForms.splice(numForms);

        return updatedForms;
      });
    }
  }, [quantity]);

  function disabled(index: number) {
    const form = forms[index];

    if (!form.operatedAt || !form.license?.id) {
      return true;
    }

    if (!form.selected && !form.expiredAt) {
      return true;
    }

    return false;
  }

  function handleSubmit() {
    if (showModal) {
      const form = forms[showModal.id];
      const data = {
        documents: form.files,
        operatedAt: form.operatedAt,
        governanceId: governance.id,
        licenseId: form.license?.id,
        status: form.selected ? 'Protocolada' : undefined,
        expiredAt: !form.selected ? form.expiredAt : undefined
      };
      historyGovernanceLicense.mutate(data, {
        onSuccess: () => {
          setSuccess((prevState) => [...prevState, { value: true, id: showModal.id }]);

          setShowModal(null);
        },
        onError: () => toast.error('Erro ao adicionar a licença e alvarás.')
      });
    }
  }

  function handleSelected(index: number) {
    const updatedForms = [...forms];

    updatedForms[index].expiredAt = undefined;

    updatedForms[index].selected = !updatedForms[index].selected;

    setForms(updatedForms);
  }

  return {
    forms,
    success,
    quantity,
    showModal,
    licenses: licenses?.data ?? [],
    isLoading: historyGovernanceLicense.isLoading,

    setForms,
    setQuantity,
    setShowModal,

    disabled,
    quantityOptions,

    handleSubmit,
    handleSelected
  };
};
