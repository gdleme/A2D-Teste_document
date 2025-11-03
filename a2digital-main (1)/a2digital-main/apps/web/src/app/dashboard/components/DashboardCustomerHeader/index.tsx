import { NewCard } from '@/components/ui/ContainerLayout';
import React from 'react';
import './styles.css';

interface DashboardCustomerHeaderProps {
  tasks: number;
  projects: number;
  companies: number;
  projectStatus: { opening: number; inProgress: number; conclusion: number };
  taskStatus: {
    open: number;
    closed: number;
    rejected: number;
    suspended: number;
    completed: number;
    in_progress: number;
    waiting_for_customer: number;
  };
}
export function DashboardCustomerHeader(props: DashboardCustomerHeaderProps) {
  const { companies, projects, projectStatus, taskStatus, tasks } = props;

  return (
    <div className="dashboard-customer-header">
      <NewCard className="dashboard-customer-card">
        <p className="dashboard-customer-card-title">Fontes Pagadoras</p>

        <h2 className="dashboard-customer-card-big-number">{companies}</h2>
      </NewCard>

      <NewCard className="dashboard-customer-card">
        <p className="dashboard-customer-card-title">Projetos</p>

        <h2 className="dashboard-customer-card-big-number">{projects}</h2>

        <div>
          <p className="dashboard-customer-card-small-number">Abertos {projectStatus?.opening}</p>
          <p className="dashboard-customer-card-small-number">
            Em andamento {projectStatus?.inProgress}
          </p>
          <p className="dashboard-customer-card-small-number">
            Concluidos {projectStatus?.conclusion}
          </p>
        </div>
      </NewCard>

      <NewCard className="dashboard-customer-card">
        <p className="dashboard-customer-card-title">Serviços</p>

        <h2 className="dashboard-customer-card-big-number">{tasks}</h2>

        <div>
          <p className="dashboard-customer-card-small-number">A iniciar {taskStatus?.open}</p>
          <p className="dashboard-customer-card-small-number">
            Em andamento {taskStatus?.in_progress}
          </p>
          <p className="dashboard-customer-card-small-number">
            Aguardando cliente {taskStatus?.waiting_for_customer}
          </p>
          <p className="dashboard-customer-card-small-number">Indeferido {taskStatus?.rejected}</p>
          <p className="dashboard-customer-card-small-number">Concluidos {taskStatus?.completed}</p>
          <p className="dashboard-customer-card-small-number">Suspenso {taskStatus?.suspended}</p>
          <p className="dashboard-customer-card-small-number">Cancelado {taskStatus?.closed}</p>
        </div>
      </NewCard>
    </div>
  );
}
