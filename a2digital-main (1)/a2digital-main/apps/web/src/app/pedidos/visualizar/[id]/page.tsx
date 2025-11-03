import { notFound } from 'next/navigation';

import { getProject } from '@/services/projectService';
import { ViewOrderById } from './view';

export default async function (props: { params: { id: string } }) {
  const id = props.params.id;

  try {
    const project = await getProject(id);

    return <ViewOrderById project={project} />;
  } catch {
    return notFound();
  }
}
