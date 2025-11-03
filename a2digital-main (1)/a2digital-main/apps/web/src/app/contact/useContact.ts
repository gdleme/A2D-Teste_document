import { type ISendContact, sendContact } from '@/services';
import { contactFormSchema } from '@/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import type { z } from 'zod';

type ContactFormData = z.infer<typeof contactFormSchema>;

export const useContact = () => {
  const form = useForm<ContactFormData>({
    defaultValues: {} as ContactFormData,
    resolver: zodResolver(contactFormSchema)
  });

  const [success, setSuccess] = useState(false);

  const mutation = useMutation({
    onSuccess: () => setSuccess(true),
    mutationFn: (data: ISendContact) => sendContact(data),
    onError: () => toast.error('Desculpe, algo deu errado ao tentar enviar o e-mail.')
  });

  function handleSubmit(data: ContactFormData) {
    mutation.mutate({
      email: data.email,
      name: data.name,
      message: data.message
    });
  }

  function handleNewMessage() {
    setSuccess(false);
    form.reset({});
  }

  return {
    form,
    success,
    handleNewMessage,
    field: form.watch(),
    loading: mutation.isLoading,
    handleSubmit: form.handleSubmit(handleSubmit)
  };
};
