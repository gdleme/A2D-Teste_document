import { notFound } from 'next/navigation';

import { ViewOrderById } from '@/app/pedidos/visualizar/[id]/view';
import { getProject } from '@/services/projectService';

export default async function (props: { params: { id: string } }) {
  const id = props.params.id;

  try {
    const project = await getProject(id);

    return <ViewOrderById project={project} />;
  } catch (e) {
    console.error(e);

    return notFound();
  }
}
