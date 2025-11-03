'use client';
import type { GridColDef, GridValidRowModel } from '@mui/x-data-grid';
import { useState } from 'react';

import { ConfirmBannerModal } from '../components/ConfirmBannerModal';
import * as S from './styles';
import { useBannersClient } from './useBannersClient';

import {
  Button,
  ButtonIcon,
  ButtonText,
  CustomPriceTable,
  Icon,
  TextFieldSearch,
  Title
} from '@/components';
import { ContainerLayout } from '@/components/ContainerLayout';
import type { Banner } from '@/schemas/Banner';
import { dateFormatted } from '@/utils';

interface BannersClientProps {
  banners: Banner[];
}
export function BannersClient(props: BannersClientProps) {
  const state = useBannersClient(props);
  const [editable, setEditable] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [selectedRow, setSelectedRow] = useState<Banner | null>(null);

  const columns: GridColDef<GridValidRowModel>[] = [
    {
      flex: 0.5,
      field: '',
      headerName: '',
      renderCell: (params) => {
        const currentDate = new Date();
        const isOn =
          new Date(params.row?.published_at) < currentDate &&
          new Date(params.row?.unpublished_at) > currentDate;

        return <S.CustomTableCell isOn={isOn}>{isOn ? 'ON' : 'OFF'}</S.CustomTableCell>;
      }
    },
    {
      flex: 1.1,
      field: 'title',
      headerName: 'Nome'
    },
    {
      flex: 0.8,
      field: 'file',
      headerName: 'Arquivo',
      valueGetter: (params) => {
        const firstUnderscoreIndex = params.row?.image?.name.indexOf('_');
        const nome = params.row?.image?.name.substring(firstUnderscoreIndex + 1);

        return `${nome}.${params.row?.image?.type}`;
      }
    },
    {
      flex: 1.1,
      field: 'created_at',
      headerName: 'Inclusão',
      valueGetter: (params) => {
        return dateFormatted(new Date(params.row?.created_at));
      }
    },
    {
      flex: 1.1,
      field: 'published_at',
      headerName: 'Publicação',
      valueGetter: (params) => {
        return dateFormatted(new Date(params.row?.published_at));
      }
    },
    {
      flex: 1.1,
      field: 'unpublished_at',
      headerName: 'Expiração',
      editable: true,
      valueGetter: (params) => {
        return dateFormatted(new Date(params.row?.unpublished_at));
      }
    },
    {
      width: 110,
      field: 'actions',
      headerName: 'Ações',
      hideSortIcons: true,
      headerAlign: 'center',
      renderCell: (params) => {
        if (editable === params.id) {
          return (
            <Button
              onClick={() => {
                const oldRow = params.row as Banner;
                const newRow = { ...oldRow };
                state.handleUpdateBanner(oldRow, newRow);

                params.api.stopRowEditMode({ id: params.id });

                setEditable(null);
              }}
              titleStyle={{ fontSize: '1.4rem' }}
            >
              Salvar
            </Button>
          );
        }

        const isSelectedRow = selectedRow && selectedRow.id === params.row?.id;

        return (
          <S.ContainerActions>
            <S.ActionItem
              onClick={() => {
                setEditable(params.id as string);

                params.api.startRowEditMode({ id: params.id });
              }}
            >
              <Icon name="edit" width={24} height={24} color="--neutral-30" />
            </S.ActionItem>
            <S.ActionItem
              onClick={() => {
                if (isSelectedRow) {
                  setShowPreview(false);

                  setSelectedRow(null);
                } else {
                  setSelectedRow(params.row as Banner);

                  setShowPreview(true);
                }
              }}
            >
              <Icon
                name="visible"
                width={24}
                height={24}
                color={isSelectedRow ? '--primary' : '--neutral-30'}
              />
            </S.ActionItem>
          </S.ContainerActions>
        );
      }
    }
  ];

  return (
    <ContainerLayout
      breadCrumbs={[
        { name: 'Página inicial', link: '/' },
        { name: 'Marketing', link: '/banners/list' }
      ]}
    >
      <S.Container>
        <S.ContainerTable>
          <Title>Marketing</Title>

          <S.TableHeader>
            <S.ButtonGroup>
              <ButtonText icon="remove" style={{ height: '4rem' }} onClick={state.handleDelete}>
                Excluir
              </ButtonText>
              <ButtonIcon onClick={state.handleCreateBanner} style={{ width: '18rem' }}>
                Novo Banner
              </ButtonIcon>
            </S.ButtonGroup>

            <S.ContainerInputSearch>
              <TextFieldSearch
                value={state.search}
                label="Qual banner procura?"
                onChange={state.setSearch}
              />
            </S.ContainerInputSearch>
          </S.TableHeader>

          <CustomPriceTable
            rows={state.banners}
            columns={columns}
            pageSize={state.banners?.length}
            height={50}
            checkboxSelection={true}
            disableSelectionOnClick={true}
            handleSelectionChange={(data) => state.setBannersIds(data as string[])}
            processRowUpdate={state.handleUpdateBanner}
            meta={state.bannersMeta}
            setPagination={state.setPagination}
            onProcessRowUpdateError={(error) => {
              return error;
            }}
          />
        </S.ContainerTable>
        <div style={{ width: '3vw' }} />
        {showPreview && selectedRow && (
          <S.ContainerPreview>
            <S.HeaderTitle style={{ fontSize: '2rem' }}>Banner atual - visualização</S.HeaderTitle>
            <S.ContentPreview>
              <>
                {selectedRow.image.type === 'png' ||
                selectedRow.image.type === 'jpg' ||
                selectedRow.image.type === 'jpeg' ? (
                  <S.BannerImage key={selectedRow.id} src={selectedRow.image.url} />
                ) : (
                  selectedRow.image.type === 'mp4' && (
                    <video controls={true} style={{ width: '100%', height: 'auto' }}>
                      <source src={selectedRow?.image?.url} type="video/mp4" />
                      Seu navegador não suporta o elemento de vídeo.
                    </video>
                  )
                )}
              </>
            </S.ContentPreview>
          </S.ContainerPreview>
        )}
      </S.Container>

      <ConfirmBannerModal
        type="remove"
        open={state.showConfirmDeleteModal}
        title="Confirma a deleção?"
        onBack={state.handleShowBackConfirmDelete}
        onCancel={state.handleCancelSubmitConfirmDelete}
        onSubmit={state.handleShowSubmitConfirmDelete}
        description="Os banners selecionados serão excluídas."
      />
    </ContainerLayout>
  );
}
