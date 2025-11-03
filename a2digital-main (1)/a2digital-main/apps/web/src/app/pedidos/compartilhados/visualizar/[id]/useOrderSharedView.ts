import { useProject } from '@/hooks/useProject';
import { useSearchParamsHandler } from '@/hooks/useSearchParamsHandler';
import type { Project, TaskDocument } from '@/schemas';
import { useEffect, useRef, useState } from 'react';

interface Props {
  order: Project['data'];
  initialOption?: string;
}
export const useOrderSharedView = ({ order, initialOption }: Props) => {
  const [expanded, setExpanded] = useState('');
  const [localProject, setLocalProject] = useState(order);
  const { updateSearchParams } = useSearchParamsHandler();
  useProject(order.id, (data) => setLocalProject(data?.data));
  const ref = useRef<Record<string, HTMLInputElement | null>>({});
  const [option, setOption] = useState(initialOption ?? 'atividades');
  const [documents, setDocuments] = useState<
    { id: string; title: string; taskId: string; document: TaskDocument }[]
  >([]);

  function handleOptionChange(value: string) {
    setExpanded('');

    setOption(value);

    updateSearchParams({ option: value }, { scroll: false });
  }

  useEffect(() => {
    if (localProject) {
      // biome-ignore lint/complexity/noForEach: <explanation>
      localProject.scopes.forEach((scope) => {
        // biome-ignore lint/complexity/noForEach: <explanation>
        scope.tasks.forEach((task) => {
          if (
            !documents.some(
              (item) => item.id === task.operational_ticket && item.title === task.title
            ) &&
            task.task_documents.length
          ) {
            setDocuments((prev) => [
              ...prev,
              {
                id: task.operational_ticket,
                title: task.title,
                taskId: task.id,
                document: task.task_documents[0]
              }
            ]);
          }
        });
      });
    }
  }, [localProject]);
  return {
    ref,
    option,
    expanded,
    documents,
    project: localProject,

    setExpanded,
    setDocuments,

    projectsOwner: localProject?.user_projects?.filter((project) => project.role === 'OWNER'),
    projectsVisitor: localProject?.user_projects?.filter((project) => project.role === 'VISITOR'),

    handleOptionChange
  };
};
