import { useDeleteLicenseType, useUpdateLicenseType } from '@/hooks/useLicenseType';
import { queryClient } from '@/providers';
import type { LicenseType } from '@/schemas/LicenseType';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface Props {
  title: string;
  phase: string;
  institutionTitle?: string;
  daysBeforeNotification: number[];
  institution: { id: string; title: string };
}

export const useUpdateLicense = (licenseType: LicenseType) => {
  const router = useRouter();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [form, setForm] = useState<Props>(() => ({
    title: licenseType.title,
    phase: licenseType.phase,
    institution: licenseType.institution,
    daysBeforeNotification: licenseType.days_before_notification
  }));

  const [customDays, setCustomDays] = useState<number | null>(
    licenseType.days_before_notification.find(
      (item) => item !== 140 && item !== 90 && item !== 60 && item !== 30
    )
  );

  const updateLicenseType = useUpdateLicenseType();
  const deleteLicenseType = useDeleteLicenseType();

  useEffect(() => {
    if (
      licenseType.days_before_notification.some(
        (item) => item !== 140 && item !== 90 && item !== 60 && item !== 30
      )
    ) {
      setForm((prev) => ({
        ...prev,
        daysBeforeNotification: [
          ...licenseType.days_before_notification.filter(
            (item) => item === 140 || item === 90 || item === 60 || item === 30
          ),
          0
        ]
      }));
    }
  }, [licenseType]);

  function handleOnChange(key: string, value) {
    if (!form) return;

    if (key === 'days') {
      const daysBeforeNotification =
        form?.daysBeforeNotification?.length > 0 ? form.daysBeforeNotification : [];

      if (daysBeforeNotification.includes(0)) {
        setCustomDays(0);
      }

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
      id: licenseType.id,
      title: form.title,
      phase: form.phase,
      institution: { id: form.institution.id },
      daysBeforeNotification: daysBeforeNotification
    };

    updateLicenseType.mutate(data);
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

  function handleDelete() {
    deleteLicenseType.mutate(licenseType.id, {
      onSuccess: () => {
        queryClient.invalidateQueries(['license-types']);
        setShowDeleteModal(false);
        router.back();
      }
    });
  }

  return {
    form,

    handleDelete,
    showDeleteModal,
    setShowDeleteModal,
    isLoadingDeleted: deleteLicenseType.isLoading,
    customDays,
    handleSubmit,
    setCustomDays,
    handleOnChange,
    disabled: disable(),
    isLoading: updateLicenseType.isLoading
  };
};
