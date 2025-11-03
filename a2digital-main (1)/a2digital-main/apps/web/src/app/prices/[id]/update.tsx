'use client';
import {
  Button,
  ButtonText,
  CustomPriceTable,
  DeleteModal,
  DeleteSuccessModal,
  EditTextarea,
  Icon
} from '@/components';
import type { UpdatePriceTableRequest } from '@/schemas/PriceTable';
import { putPriceTable } from '@/services/priceTableService';
import { dateFormatted } from '@/utils';
import type { GridColDef, GridValidRowModel } from '@mui/x-data-grid';
import { useParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { PriceContainer, PriceTextField, PriceUpdateModal } from '../components';
import * as S from './styles';
import { usePriceViewService } from './usePriceViewService';

export function PriceViewClient() {
  const { id } = useParams();
  const state = usePriceViewService(String(id));
  const [editable, setEditable] = useState(null);

  const handleUpdateRow = async (newRow, oldRow) => {
    const updatedPrices = {};
    const orderItemCostPrices = [];
    const orderItemPrice =
      typeof oldRow.hours === 'object'
        ? {
            id: oldRow?.hours?.id,
            price: newRow?.hours
          }
        : null;

    const companyPriceTable =
      newRow.validityAt && newRow.validityAt !== oldRow.validityAt
        ? {
            id: newRow.id,
            expiredAt: newRow.validityAt
          }
        : null;

    Object.keys(newRow).forEach((key) => {
      if (key.includes('costs')) {
        const columnIndex = Number.parseInt(key.split(' ')[1]) - 1;
        const priceId = oldRow?.costs[columnIndex]?.id;
        const updatedPrice = newRow[key];

        if (priceId !== undefined) {
          orderItemCostPrices.push({
            id: priceId,
            price: newRow[key]
          });
        }

        updatedPrices[priceId] = updatedPrice;
      }
    });

    const body: UpdatePriceTableRequest = {};

    if (companyPriceTable) {
      body.companyPriceTable = companyPriceTable;
    }

    if (orderItemPrice) {
      body.orderItemPrice = orderItemPrice;
    }

    if (orderItemCostPrices.length !== 0) {
      body.orderItemCostPrices = orderItemCostPrices;
    }

    if (
      typeof newRow.hours === 'number' ||
      typeof body.orderItemPrice?.price === 'string' ||
      body.companyPriceTable
    ) {
      try {
        const result = await putPriceTable(oldRow.priceTableId, body);

        return result;
      } catch (error) {
        console.error('Erro ao atualizar dados:', error);
      }
    }
  };

  const columnsPriceView: GridColDef<GridValidRowModel>[] = useMemo(
    () => [
      {
        flex: 1.5,
        field: 'name',
        headerName: 'Cliente',
        valueGetter: (params) => {
          return params.row?.name;
        }
      },
      {
        flex: 0.9,
        field: 'recordingAt',
        headerName: 'Registro',
        valueGetter: (params) => {
          return dateFormatted(new Date(params.row?.recordingAt));
        }
      },
      {
        flex: 0.9,
        field: 'validityAt',
        headerName: 'Validade',
        editable: true,
        valueGetter: (params) => {
          return params.row.validityAt
            ? dateFormatted(new Date(params.row?.validityAt))
            : 'Não existe';
        }
      },
      {
        flex: 0.9,
        field: 'updated_at',
        headerName: 'Atualização',
        valueGetter: (params) => {
          return dateFormatted(new Date(params.row?.updated_at));
        }
      },
      {
        flex: 1,
        field: 'actions',
        headerName: 'Ações',
        align: 'center',
        hideSortIcons: true,
        headerAlign: 'center',
        renderCell: (params) => {
          if (editable === params.id) {
            return (
              <Button
                onClick={() => {
                  const oldRow = params.row;
                  const newRow = { ...oldRow };
                  handleUpdateRow(newRow, oldRow);
                  params.api.stopRowEditMode({ id: params.id });
                  setEditable(null);
                }}
                titleStyle={{ fontSize: '1.4rem' }}
              >
                Salvar
              </Button>
            );
          }

          return (
            <S.Actions>
              {/* <S.ActionItem>
                <Icon name="visible" width={24} height={24} color="--neutral-30" />
              </S.ActionItem> */}
              {params.row?.validityAt && (
                <S.ActionItem
                  onClick={() => {
                    setEditable(params.id as string);
                    params.api.startRowEditMode({ id: params.id });
                  }}
                >
                  <Icon name="edit" width={24} height={24} color="--neutral-30" />
                </S.ActionItem>
              )}

              <S.ActionItem
                onClick={() =>
                  state.handleDeletePriceTable({
                    id: params.row?.id,
                    name: params.row?.name,
                    recordingAt: params.row?.recordingAt,
                    updated_at: params.row?.updated_at,
                    validityAt: params.row?.validityAt
                  })
                }
              >
                <Icon name="remove" width={20} height={20} color="--neutral-30" />
              </S.ActionItem>
            </S.Actions>
          );
        }
      }
    ],
    [editable]
  );

  let maxLength = 0;
  state.services?.forEach((orderItem) => {
    if (orderItem.costs.length) {
      if (maxLength < orderItem.costs.length) {
        maxLength = orderItem.costs.length;
      }
    }
  });

  const columnsCosts: GridColDef<GridValidRowModel>[] = [];

  for (let i = 0; i < maxLength; i++) {
    columnsCosts.push({
      width: 140,
      field: `costs ${i + 1}`,
      editable: true,
      headerName: `Custa ${i + 1} R$`,
      valueGetter: (params) => {
        return params.row?.costs[i]?.price;
      }
    });
  }

  const columnsPriceEditable: GridColDef<GridValidRowModel>[] = [
    {
      width: 110,
      field: 'id',
      headerName: 'Código'
    },
    {
      width: 150,
      field: 'updated_at',
      headerName: 'Atualização',
      valueGetter: (params) => {
        return dateFormatted(new Date(params.row?.updated_at));
      }
    },
    {
      width: 160,
      field: 'service',
      headerName: 'Serviço',
      renderEditCell: (params) => <EditTextarea {...params} />
    },
    {
      width: 120,
      field: 'city',
      headerName: 'Cidade'
    },
    {
      width: 130,
      field: 'state',
      headerName: 'Estado'
    },
    ...columnsCosts,
    {
      width: 140,
      field: 'hours',
      headerName: 'Honorários',
      editable: true,
      valueGetter: (params) => {
        return params.row?.hours?.price;
      }
    },
    {
      width: 100,
      field: 'actions',
      headerName: 'Ações',
      align: 'center',
      hideSortIcons: true,
      headerAlign: 'center',
      renderCell: (params) => {
        if (editable === params.id) {
          return (
            <Button
              onClick={() => {
                const oldRow = params.row;
                const newRow = { ...oldRow };
                handleUpdateRow(newRow, oldRow);
                params.api.stopRowEditMode({ id: params.id });
                setEditable(null);
              }}
              titleStyle={{ fontSize: '1.4rem' }}
            >
              Salvar
            </Button>
          );
        }

        return (
          <S.Actions>
            <S.ActionItem
              onClick={() => {
                setEditable(params.id as string);
                params.api.startRowEditMode({ id: params.id });
              }}
            >
              <Icon name="edit" width={24} height={24} color="--neutral-30" />
            </S.ActionItem>
          </S.Actions>
        );
      }
    }
  ];

  function UpdateModal() {
    return (
      <PriceUpdateModal
        onBack={state.handleBack}
        onSave={state.handleUpdatePrice}
        open={state.showUpdatePriceModal}
        onClose={state.handleCancelPriceUpdate}
        title="Confirma  alteração na lista de preço"
        description="Não há como desfazer qualquer alteração."
      />
    );
  }
  return (
    <PriceContainer breadCrumbs={state.breadCrumbs} modal={UpdateModal}>
      <S.Container>
        <S.Description>
          Para encontrar um serviço específico busque por código ou pelo termo de seu nome.
          <br />
          Clique no campo para alterar a informação. Uma alteração não pode ser desfeita após ser
          salva.
        </S.Description>
        <CustomPriceTable
          rows={state.data}
          columns={columnsPriceView}
          pageSize={state.data?.length}
          processRowUpdate={handleUpdateRow}
          getRowHeight={() => 'auto'}
          style={{
            marginTop: '-1.4rem',
            marginBottom: '2rem',
            '& .MuiDataGrid-cell': { py: '8px' }
          }}
          onProcessRowUpdateError={(error) => {
            return error;
          }}
        />
        <S.ContainerHeaderTable>
          <ButtonText onClick={state.handleBack}>VOLTAR</ButtonText>
          <S.ContainerFilter>
            <Icon name="tune" width={20} height={20} />
            <PriceTextField
              type="date"
              placeholder="Código"
              options={state.ids}
              value={state.searchId}
              sx={{ width: '20rem' }}
              onChange={state.setSearchId}
            />
            <S.ContainerSearch>
              <S.SearchInput
                id="search-name"
                placeholder="Nome do Serviço"
                value={state.search}
                onChange={(e) => state.setSearch(e.target.value)}
              />
              <Icon name="search" width={24} height={24} color="--primary" />
            </S.ContainerSearch>
          </S.ContainerFilter>
        </S.ContainerHeaderTable>

        <CustomPriceTable
          rows={state.services}
          getRowHeight={() => 'auto'}
          columns={columnsPriceEditable}
          pageSize={state.services?.length}
          processRowUpdate={handleUpdateRow}
          style={{
            marginTop: '-1.4rem',
            marginBottom: '2rem',
            '& .MuiDataGrid-cell': { py: '8px' }
          }}
          onProcessRowUpdateError={(error) => {
            return error;
          }}
        />

        <DeleteModal
          type="price"
          name={state.priceData?.name}
          loading={state.deleteIsLoading}
          onSubmit={state.handleSubmitDeletePriceTable}
          open={state.showConfirmDeletePriceTableModal}
          onCancel={state.handleOnCloseConfirmDeleteModal}
        />

        <DeleteSuccessModal
          type="price"
          name={state.priceData?.name}
          open={state.showSuccessDeletePriceTableModal}
          onClose={state.handleOnCloseSuccessDeletePriceTableModal}
        />
      </S.Container>
    </PriceContainer>
  );
}
