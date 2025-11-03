import { downloadDocument } from '@/services/dashboardService';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';

export const useDownloadDocument = () => {
  return useMutation({
    mutationFn: downloadDocument,
    onError: () => toast.error('Erro ao baixar o documento. Tente novamente.'),
    onSuccess: async (response) => {
      window.open(response);
    }
  });
};
