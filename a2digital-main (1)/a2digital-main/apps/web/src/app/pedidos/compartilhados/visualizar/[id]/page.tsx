import { ViewOrderById } from '@/app/pedidos/visualizar/[id]/view';
import { getProject } from '@/services/projectService';

export default async function ({ params }: { params: { id: string } }) {
  const project = await getProject(params['id']);

  return <ViewOrderById project={project} />;
}
