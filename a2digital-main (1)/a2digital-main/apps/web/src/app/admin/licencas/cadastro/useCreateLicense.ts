import { useCreateLicenseType } from '@/hooks/useLicenseType';
import { useState } from 'react';

interface Props {
  title: string;
  phase: string;
  institutionTitle?: string;
  daysBeforeNotification: number[];
  institution: { id: string; title: string };
}

const defaultValue = {
  title: '',
  phase: '',
  institution: null,
  daysBeforeNotification: [],
  institutionTitle: ''
};
export const useCreateLicense = () => {
  const [form, setForm] = useState<Props>(defaultValue);
  const [customDays, setCustomDays] = useState<number | null>(null);

  const createLicenseType = useCreateLicenseType();

  function handleOnChange(key: string, value) {
    if (!form) return;

    if (key === 'days') {
      const daysBeforeNotification =
        form?.daysBeforeNotification?.length > 0 ? form.daysBeforeNotification : [];

      const updatedDays = daysBeforeNotification.includes(value)
        ? daysBeforeNotification.filter((day) => day !== value)
        : [...daysBeforeNotification, value];

      setForm({ ...form, daysBeforeNotification: updatedDays });
    } else {
      setForm({ ...form, [key]: value });
    }
  }

  function handleSubmit() {
    const daysBeforeNotification = form.daysBeforeNotification
      .map((item) => {
        if (item === 0) {
          return customDays;
        }

        return item;
      })
      .sort((a, b) => a - b);

    const data = {
      title: form.title,
      phase: form.phase,
      daysBeforeNotification: daysBeforeNotification,
      institution: {
        id: form.institution.id !== 'other' ? form.institution.id : undefined,
        title: form.institution.id === 'other' ? form.institutionTitle : undefined
      }
    };

    createLicenseType.mutate(data);
  }

  function disable() {
    let isValid = true;

    if (form.title?.length === 0) {
      isValid = false;
    }

    if (!form.institution) {
      isValid = false;
    }

    if (form.phase.length === 0) {
      isValid = false;
    }

    if (form.institution?.id === 'other' && form.institutionTitle?.length === 0) {
      isValid = false;
    }

    if (form.daysBeforeNotification?.length === 0) {
      isValid = false;
    }

    if (form.daysBeforeNotification?.includes(0) && !customDays) {
      isValid = false;
    }

    return isValid;
  }

  function handleClean() {
    setCustomDays(null);
    setForm(defaultValue);
  }

  return {
    form,

    customDays,
    handleSubmit,
    setCustomDays,
    handleOnChange,
    disabled: disable(),
    handleClean: handleClean,
    isLoading: createLicenseType.isLoading
  };
};
