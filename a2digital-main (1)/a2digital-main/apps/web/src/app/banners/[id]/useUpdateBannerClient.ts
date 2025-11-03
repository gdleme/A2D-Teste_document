import { queryClient } from '@/providers';
import type { Banner } from '@/schemas/Banner';
import { type IUpdateBanner, bannerService } from '@/services';
import { parseDate, updateBannerFormSchema } from '@/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';

type UpdateBannerFormData = z.infer<typeof updateBannerFormSchema>;

export const useUpdateBannerClient = (banner: Banner) => {
  const router = useRouter();
  const [message, setMessage] = useState('');
  const [showErrorDeleteBanner, setShowErrorDeleteBanner] = useState(false);
  const [showUpdateBannerModal, setShowUpdateBannerModal] = useState(false);
  const [showSuccessDeleteBanner, setShowSuccessDeleteBanner] = useState(false);
  const [showErrorUpdateBannerModal, setShowErrorUpdateBannerModal] = useState(false);
  const [showConfirmDeleteBannerModal, setShowConfirmDeleteBannerModal] = useState(false);

  const form = useForm<UpdateBannerFormData>({
    defaultValues: {
      id: banner.id,
      title: banner.title,
      alt: banner.alt ? banner.alt : undefined,
      file: banner.image.name + '.' + banner.image.type,
      publicationDate: new Date(banner.published_at).toISOString().split('T')[0],
      expirationDate: new Date(banner.unpublished_at).toISOString().split('T')[0]
    },
    resolver: zodResolver(updateBannerFormSchema)
  });

  const updateBannerMutation = useMutation({
    onSuccess: () => setShowUpdateBannerModal(true),
    mutationFn: (data: IUpdateBanner) => bannerService.updateBanner(data),
    onError: (error: Error) => {
      setMessage(error.toString().replace('Error:', ''));
      setShowErrorUpdateBannerModal(true);
    }
  });

  const deleteBannerMutation = useMutation({
    onSuccess: () => {
      setShowConfirmDeleteBannerModal(false);
      setShowSuccessDeleteBanner(true);
    },
    mutationFn: () => bannerService.deleteBanner(banner.id),
    onError: (error: Error) => {
      setMessage(error.toString().replace('Error:', ''));
      setShowConfirmDeleteBannerModal(false);
      setShowErrorDeleteBanner(true);
    }
  });

  function handleCloseErrorDeleteBannerModal() {
    setMessage('');
    setShowErrorDeleteBanner(false);
  }

  function handleCloseSuccessDeleteBannerModal() {
    queryClient.invalidateQueries(['banners']);
    router.back();
    setShowSuccessDeleteBanner(false);
  }

  function handleUpdateBannerModal() {
    queryClient.invalidateQueries(['banners']);
    router.back();
    setShowUpdateBannerModal(false);
  }

  function handleUpdateBanner(data: UpdateBannerFormData) {
    updateBannerMutation.mutate({
      id: data.id,
      alt: data.alt,
      publishedAt: parseDate(data.publicationDate),
      unpublishedAt: parseDate(data.expirationDate)
    });
  }

  function handleCloseErrorUpdateBannerModal() {
    setShowErrorUpdateBannerModal(false);
    setMessage('');
  }

  return {
    form,
    message,
    showUpdateBannerModal,
    showErrorDeleteBanner,
    showSuccessDeleteBanner,
    handleUpdateBannerModal,
    showErrorUpdateBannerModal,
    showConfirmDeleteBannerModal,
    handleBack: () => router.back(),
    handleCloseErrorDeleteBannerModal,
    handleCloseErrorUpdateBannerModal,
    handleCloseSuccessDeleteBannerModal,
    loading: updateBannerMutation.isLoading,
    altError: form.formState.errors.alt?.message,
    deleteLoading: deleteBannerMutation.isLoading,
    handleDeleteBanner: () => deleteBannerMutation.mutate(),
    handleUpdateBanner: form.handleSubmit(handleUpdateBanner),
    expirationDateError: form.formState.errors.expirationDate?.message,
    publicationDateError: form.formState.errors.publicationDate?.message,
    handleConfirmDeleteBanner: () => setShowConfirmDeleteBannerModal(true),
    handleConfirmDeleteBannerModal: () => setShowConfirmDeleteBannerModal(false)
  };
};
