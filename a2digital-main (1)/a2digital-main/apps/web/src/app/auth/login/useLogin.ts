import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';

import { login } from '@/services';

export const useLogin = () => {
  const [email, setEmail] = useState('');
  const [failure, setFailure] = useState('');
  const [success, setSuccess] = useState(false);

  const mutation = useMutation({
    onSuccess: () => setSuccess(true),
    mutationFn: (email: string) => login(email),
    onError: (error: any) => setFailure(error.message)
  });

  const handleSubmit = () => {
    mutation.mutate(email);
  };

  const handleBack = () => {
    setSuccess(false);

    setFailure('');

    setEmail('');
  };

  const handleChange = (value: string) => {
    setEmail(value);

    setFailure('');
  };

  return {
    email,
    success,
    failure,
    handleBack,
    handleChange,
    handleSubmit,
    loading: mutation.isLoading
  };
};
