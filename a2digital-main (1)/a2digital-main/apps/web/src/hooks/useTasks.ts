import { type IGetTasks, getTasks } from '@/services/projectService';
import { useQuery } from '@tanstack/react-query';

export const useTasks = (params: IGetTasks) => {
  const { data = [], isLoading } = useQuery({
    queryKey: ['tasks', params],
    queryFn: () => getTasks(params)
  });

  return { tasks: data, isLoading };
};
