'use client';

import { Button, Icon } from '@/components';
import { ContainerLayout } from '@/components/ContainerLayout';
import { CustomProjectsTable } from '@/components/Tables/CustomProjectsTable';
import type { IListProjects } from '@/schemas';
import { getProjects } from '@/services/projectService';
import { dateFormatted } from '@/utils';
import type { GridColDef, GridValidRowModel } from '@mui/x-data-grid';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import * as S from './styles';

interface PageParams {
  searchParams: {
    title: string;
  };
}

export default function ({ searchParams: { title } }: PageParams) {
  const router = useRouter();

  // biome-ignore lint/correctness/noUnusedVariables: <explanation>
  const [pagination, setPagination] = useState(1);
  // biome-ignore lint/correctness/noUnusedVariables: <explanation>
  const [projects, setProjects] = useState<IListProjects>(null);

  const breadCrumbs = [
    {
      name: 'Página Inicial',
      link: '/'
    },
    {
      name: 'Pesquisa',
      link: `/search?title=${title}`
    }
  ];

  // const handleProjects = useCallback(async () => {
  //   const filters = {
  //     title,
  //     page: pagination
  //   };

  //   try {
  //     const response = await getProjects(filters);

  //     // setProjects(response);
  //   } catch {
  //     toast.error('Ocorreu um erro ao carregar os projetos. Tente novamente mais tarde.');
  //   }
  // }, [title, pagination]);

  // useEffect(() => {
  //   handleProjects();
  // }, [handleProjects]);

  const handleViewProject = (data: { id: string }) => {
    router.push('/orders/view/' + data.id);
  };

  const columns: GridColDef<GridValidRowModel>[] = [
    {
      flex: 1.7,
      field: 'comercial_ticket',
      headerName: 'Ticket Comercial',
      valueGetter: (params) =>
        params.row['comercial_ticket'] === '0' ? '-' : `#${params.row['comercial_ticket']}`
    },
    {
      field: 'evolution',
      headerName: 'Evolução',
      flex: 0.7
    },
    {
      flex: 0.7,
      field: 'status',
      headerName: 'Status'
    },
    {
      field: 'pending',
      headerName: 'Pendências',
      flex: 0.8
    },
    {
      field: 'created_at',
      headerName: 'Data',
      flex: 0.8,
      valueGetter: (params) => {
        return dateFormatted(new Date(params.row?.created_at));
      }
    },
    {
      flex: 0.5,
      field: 'actions',
      headerName: 'Ações',
      hideSortIcons: true,
      headerAlign: 'center',
      align: 'center',
      renderCell: (params) => (
        <S.ContainerActions>
          <S.ActionItem onClick={() => handleViewProject(params.row as { id: string })}>
            <Icon name="visible" width={24} height={24} color="--neutral-30" />
          </S.ActionItem>
        </S.ContainerActions>
      )
    }
  ];

  return (
    <S.Container>
      <ContainerLayout breadCrumbs={breadCrumbs}>
        <div>
          <S.Title>Resultados da Pesquisa</S.Title>
          <S.Subtitle>Termo buscado: {title}</S.Subtitle>
        </div>

        <div
          style={{
            marginTop: 20,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'end',
            gap: 12.5
          }}
        >
          <Button
            titleStyle={{ fontWeight: 400, textAlign: 'end' }}
            onClick={() => router.push('/')}
          >
            Voltar
          </Button>

          {projects && (
            <CustomProjectsTable
              style={{ width: '100%' }}
              columns={columns}
              rows={projects?.data}
              meta={projects?.meta}
              setPagination={setPagination}
            />
          )}
        </div>
        <div />
      </ContainerLayout>
    </S.Container>
  );
}
