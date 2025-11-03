'use client';

import { Box } from '@mui/material';
import { useRouter } from 'next/navigation';

import * as Styled from './styles';
import { useListLicenses } from './useListLicenses';

import { NewIcon } from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { ConfirmLicenseTypeModal } from '@/components/Modals/ConfirmModal';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import { Sidebar } from '@/components/side-bar';
import { ROUTERS } from '@/schemas/Routes';

import '../styles.css';

export default function Licenses({ searchParams }: { searchParams: object }) {
  const router = useRouter();
  const { columns, data, ...state } = useListLicenses(searchParams['title']);

  return (
    <Styled.Container>
      <Sidebar />
      <Styled.Content>
        <Styled.Card>
          <Styled.Title>Gestão de licenças para governança</Styled.Title>
          <Styled.Description>
            Nesta área são relacionadas e incluídas as licenças que farão parte da governança dos
            Clientes
          </Styled.Description>
          <Styled.ContainerTitle>{state.totalLicenses} Licenças cadastradas</Styled.ContainerTitle>
        </Styled.Card>

        <Styled.Card>
          <Styled.CardHeader direction="row" spacing={2} mb={2}>
            <Box flex={1}></Box>

            <Box id="new-select-field" sx={{ width: 300 }}>
              <Autocomplete
                placeholder="Licença"
                value={state.search}
                onChange={state.handleChange}
                options={data}
              />
            </Box>

            <Styled.Button onClick={() => router.push(ROUTERS.LICENSES.CREATE)}>
              <NewIcon />
              Nova Licença
            </Styled.Button>

            <Styled.Button onClick={() => router.push(ROUTERS.LICENSES.CREATE_BULK_LICENSE)}>
              <NewIcon />
              Licença em massa
            </Styled.Button>
          </Styled.CardHeader>

          <ResponsiveTable
            columns={columns}
            searchTerm={state.search?.title}
            numberOfRows={15}
            rows={data}
            isLoading={state.isLoading}
          />
        </Styled.Card>
      </Styled.Content>

      <ConfirmLicenseTypeModal
        open={state.showDeleteModal}
        onSubmit={state.handleDelete}
        isLoading={state.isLoadingDeleted}
        onClose={() => state.setShowDeleteModal(false)}
      />
    </Styled.Container>
  );
}
