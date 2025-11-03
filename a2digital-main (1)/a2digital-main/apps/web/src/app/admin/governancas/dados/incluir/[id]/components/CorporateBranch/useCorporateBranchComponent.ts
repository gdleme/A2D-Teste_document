import type { AxiosError } from 'axios';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';

import type { AutocompleteOptionProps } from '@/components/Inputs/Autocomplete';
import { useCities, useCountries, useStates } from '@/hooks/useAddress';
import { useIncludeDataField } from '@/hooks/useGovernances';
import { EGovernanceCategories } from '@/services/GovernanceService';
import { cepFormatter } from '@/utils/cepFormatter';
import { cnpjFormatter } from '@/utils/cnpjFormatter';
import { parseExcelDate, processExcelFile } from '@/utils/xlsx';

const defaultValue = {
  nire: '',
  cnpj: '',
  address: '',
  zipCode: '',
  complement: '',
  operatedAt: new Date(),
  city: null as AutocompleteOptionProps,
  state: null as AutocompleteOptionProps,
  country: null as AutocompleteOptionProps
};

export const useCorporateBranchComponent = (governanceId: string) => {
  const fileRef = useRef<HTMLInputElement>();
  const [hasFile, setHasFile] = useState(false);
  const [showError, setShowError] = useState(false);
  const [forms, setForms] = useState([defaultValue]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [alreadyExist, setAlreadyExist] = useState(false);
  const showModalRef = useRef<{ id: number; value: boolean; cnpj: string }>(null);
  const [alreadyExists, setAlreadyExists] = useState<{ id: number; value: string }[]>([]);
  const [quantity, setQuantity] = useState<AutocompleteOptionProps>({ id: '1', title: '1' });
  const [showModal, setShowModal] = useState<{ id: number; value: boolean; cnpj: string } | null>(
    null
  );
  const [showSuccessGovernance, setShowSuccessGovernance] = useState<{
    id: number;
    cnpj: string;
    value: boolean;
  }>(null);
  const [success, setSuccess] = useState<
    { id: number; value: boolean; success?: boolean; type: 'branches' | 'governance' }[]
  >([]);

  const { data: cities = [] } = useCities();
  const { data: countries = [] } = useCountries();
  const includeDataField = useIncludeDataField<object>();
  const { data: states = [] } = useStates(forms[0]?.country?.id);

  function handleSubmit() {
    if (showModal) {
      const form = forms[showModal.id];
      const data = {};
      data['nire'] = form.nire;

      data['address'] = form.address;

      data['city_id'] = form.city.id;

      data['operated_at'] = form.operatedAt;

      data['complement'] = form.complement ?? null;

      data['cnpj'] = form.cnpj.replace(/\D/g, '');

      data['zip_code'] = form.zipCode.replace(/\D/g, '');

      includeDataField.mutate(
        { option: EGovernanceCategories.BRANCHES, governanceId, data },
        {
          onSuccess: () => {
            setAlreadyExist(false);

            setSuccess((prevState) => [
              ...prevState,
              { value: true, id: showModal.id, success: true, type: 'branches' }
            ]);

            showModalRef.current = showModal;

            setShowModal(null);

            setShowSuccessGovernance({ id: showModal.id, cnpj: form.cnpj, value: true });
          },
          onError: (error: AxiosError) => {
            if (error.response.status === 409) {
              setAlreadyExist(true);

              setAlreadyExists((prev) => [...prev, { id: showModal.id, value: form.cnpj }]);

              showModalRef.current = showModal;

              setShowSuccessGovernance({ id: showModal.id, cnpj: form.cnpj, value: true });

              setShowModal(null);
            } else {
              setShowModal(null);

              setAlreadyExist(false);

              setShowSuccessGovernance(null);

              showModalRef.current = null;

              setSuccess((prevState) => [
                ...prevState,
                { value: false, id: showModal.id, success: false, type: 'branches' }
              ]);

              toast.error('Erro ao adicionar o filial.');
            }
          }
        }
      );
    }
  }

  function disabled(index: number) {
    const form = forms[index];

    if (form.cnpj.length !== 18 || form.zipCode.length !== 9) {
      return true;
    }

    if (!form.country?.id || !form.state?.id || !form.city?.id) {
      return true;
    }

    if (!form.operatedAt || !form.address || !form.complement) {
      return true;
    }

    return false;
  }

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

  async function onChangeReadFile(file: File) {
    const data = await processExcelFile(file);

    if (data.length) {
      const newForms = [];

      for (const item of data) {
        const form = {
          nire: item['NIRE'],
          address: item['Endereço'],
          complement: item['Complemento'],
          cnpj: cnpjFormatter(String(item['CNPJ']).replace(/\D/g, '')),
          operatedAt: parseExcelDate(Number(item['Data de abertura'])),
          zipCode: cepFormatter(String(item['CEP']).replace(/\D/g, '')),
          city: cities.find((city) => city.name === String(item['Cidade']).toLocaleUpperCase()),
          state: cities.find((city) => city.name === String(item['Cidade']).toLocaleUpperCase())
            ?.state,
          country: countries.find(
            (country) => country.name === String(item['País']).toLocaleUpperCase()
          )
        };

        newForms.push(form);
      }

      setSuccess([]);

      setHasFile(true);

      setForms(newForms);

      setShowSuccess(null);

      setShowSuccessGovernance(null);

      setQuantity({ id: String(data.length), title: String(data.length) });
    }
  }

  function handleSubmitGovernance() {
    const form = forms[showSuccessGovernance.id];
    const data = { is_governance: true, cnpj: form.cnpj.replace(/\D/g, '') };

    includeDataField.mutate(
      { option: EGovernanceCategories.BRANCHES, governanceId, data },
      {
        onSuccess: () => {
          setShowSuccess(true);

          setAlreadyExist(false);

          setShowSuccessGovernance(null);

          const updatedSuccess = [...success];

          if (updatedSuccess.some((item) => item.id === showModalRef.current?.id)) {
            updatedSuccess[showModalRef.current?.id].type = 'governance';
          } else {
            updatedSuccess.push({
              id: showModalRef.current?.id,
              value: true,
              success: true,
              type: 'governance'
            });
          }

          setSuccess(updatedSuccess);

          showModalRef.current = null;
        },
        onError: (error: AxiosError) => {
          if (error.response.status === 409) {
            return setShowError(true);
          }

          setShowSuccess(false);

          setShowSuccessGovernance(null);

          toast.error('Erro ao cadastrar governança.');
        }
      }
    );
  }

  return {
    forms,
    cities,
    fileRef,
    success,
    hasFile,
    quantity,
    showError,
    showSuccess,
    alreadyExist,
    alreadyExists,
    setShowSuccess,
    onChangeReadFile,
    showSuccessGovernance,
    isLoading: includeDataField.isLoading,

    showModal,
    states,
    disabled,
    setForms,
    countries,
    setQuantity,
    setShowModal,
    handleSubmit,
    setShowError,
    handleSubmitGovernance,
    setShowSuccessGovernance
  };
};
