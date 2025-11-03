import { queryClient } from '@/providers';
import { ReportsService } from '@/services/ReportsService';
import { useMutation } from '@tanstack/react-query';
import { useMemo } from 'react';
import { toast } from 'react-toastify';

export const useReportsMutation = () => {
  return useMutation({
    mutationFn: async (data: {
      data: any;
      type: 'XLSX' | 'PDF|VIEW' | 'CSV' | 'PDF|DASHBOARD' | 'PDF';
    }) => {
      return fetch('/api/reports', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' }
      });
    },
    onSuccess: async (response: Response) => {
      if (response.status !== 200) {
        // const data = await response.json();
      } else {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        window.open(url);
      }
    }
  });
};

export const useCreateReport = () => {
  const service = useMemo(() => new ReportsService(), []);

  return useMutation({
    mutationFn: service.create
  });
};

export const useDeleteReport = () => {
  const service = useMemo(() => new ReportsService(), []);

  return useMutation({
    mutationFn: service.delete,
    onSuccess: () => {
      queryClient.invalidateQueries(['projects', 'reports']);
      queryClient.invalidateQueries(['projects', 'me', 'reports']);
    },
    onError: () => toast.error('Ocorreu um erro ao excluir o relatório. Tente novamente.')
  });
};
