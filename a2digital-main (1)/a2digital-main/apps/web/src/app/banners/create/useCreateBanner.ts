import { queryClient } from '@/providers';
import { bannerService } from '@/services';
import { createBannerFormSchema, parseDate } from '@/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';

type CreateBannerFormData = z.infer<typeof createBannerFormSchema>;

export const useCreateBanner = () => {
  const router = useRouter();
  const refUploadImage = useRef<HTMLInputElement>();
  const [message, setMessage] = useState('');
  const [showCreateBannerModal, setShowCreateBannerModal] = useState(false);
  const [showErrorCreateBannerModal, setErrorShowCreateBannerModal] = useState(false);

  const form = useForm<CreateBannerFormData>({ resolver: zodResolver(createBannerFormSchema) });

  const mutation = useMutation({
    onSuccess: () => setShowCreateBannerModal(true),
    mutationFn: (data: FormData) => bannerService.createBanner(data),
    onError: (error) => {
      setMessage(error.toString().replace('Error:', ''));
      setErrorShowCreateBannerModal(true);
    }
  });

  function handleSubmit(data: CreateBannerFormData) {
    data.file.map((_, index) => {
      const formData = new FormData();
      formData.append('title', data.title);
      data.alt && formData.append('alt', data.alt);
      formData.append('file', form.watch('file')[index] as File);
      formData.append('permanent', String(data.permanent ? data.permanent : false));
      formData.append('publishedAt', parseDate(data.publicationDate).toISOString());
      formData.append('unpublishedAt', parseDate(data.expirationDate).toISOString());

      mutation.mutate(formData);
    });
  }

  function handleCloseCreateBannerModal() {
    queryClient.invalidateQueries(['banners']);
    setShowCreateBannerModal(false);
    router.back();
  }

  function handleCloseErrorCreateBannerModal() {
    setMessage('');
    setErrorShowCreateBannerModal(false);
  }

  return {
    form,
    message,
    refUploadImage,
    showCreateBannerModal,
    showErrorCreateBannerModal,
    loading: mutation.isLoading,
    isFile: !!form.watch('file'),
    handleCloseCreateBannerModal,
    handleCloseErrorCreateBannerModal,
    handleCancel: () => router.push('/banners/list'),
    altError: form.formState.errors.alt?.message,
    handleSubmit: form.handleSubmit(handleSubmit),
    titleError: form.formState.errors.title?.message,
    expirationDateError: form.formState.errors.expirationDate?.message,
    publicationDateError: form.formState.errors.publicationDate?.message,
    fileError: form.formState.errors.file?.message
      ? String(form.formState.errors.file?.message)
      : ''
  };
};
