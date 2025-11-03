import { queryClient } from '@/providers';
import type { IShowPriceTable } from '@/schemas/PriceTable';
import { deletePriceTable, getPriceTable } from '@/services/priceTableService';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
interface IListPriceTableFront {
  id: string;
  name: string;
  recordingAt: Date;
  updated_at: Date;
  validityAt: Date;
}

export const usePriceViewService = (id: string) => {
  const router = useRouter();
  const [showUpdatePriceModal, setShowUpdatePriceModal] = useState(false);
  const [searchId, setSearchId] = useState<{ id: string; label: string }>();
  const [data, setData] = useState<IShowPriceTable>({} as IShowPriceTable);
  const [priceData, setPriceData] = useState<IListPriceTableFront | null>(null);
  const [showConfirmDeletePriceTableModal, setShowConfirmDeletePriceTableModal] = useState(false);
  const [showSuccessDeletePriceTableModal, setShowSuccessDeletePriceTableModal] = useState(false);
  const [search, setSearch] = useState('');
  const [serviceFilter, setServiceFilter] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const result = data.service_items
        ? data.service_items
            .filter((serviceItem) => {
              return serviceItem.external_id === searchId.label;
            })
            .map((serviceItem) => ({
              priceTableId: data.id,
              id: serviceItem.external_id,
              updated_at: new Date(serviceItem.updated_at),
              recordingAt: new Date(),
              city: serviceItem.service_item_price?.city?.name || undefined,
              state: serviceItem.service_item_price?.state?.name || undefined,
              costs: serviceItem.service_item_cost_price?.map((cost) => ({
                id: cost.id,
                price: cost.price
              })),
              hours: {
                id: serviceItem.service_item_price.id,
                price: serviceItem.service_item_price.price
              },
              service: serviceItem.title
            }))
        : [];

      setServiceFilter(result);
      setSearchId(null);
    }

    if (searchId?.id) {
      fetchData();
      setSearchId(null);
    }
  }, [searchId]);

  useEffect(() => {
    async function fetchData() {
      const result = data.service_items
        ? data.service_items
            .filter((serviceItem) => {
              return serviceItem.title.includes(search);
            })
            .map((serviceItem) => ({
              priceTableId: data.id,
              id: serviceItem.external_id,
              updated_at: new Date(serviceItem.updated_at),
              recordingAt: new Date(),
              city: serviceItem.service_item_price?.city?.name || undefined,
              state: serviceItem.service_item_price?.state?.name || undefined,
              costs: serviceItem.service_item_cost_price?.map((cost) => ({
                id: cost.id,
                price: cost.price
              })),
              hours: {
                id: serviceItem.service_item_price.id,
                price: serviceItem.service_item_price.price
              },
              service: serviceItem.title
            }))
        : [];

      setServiceFilter(result);
    }

    if (search && search !== '') {
      fetchData();
      setSearch('');
    }
  }, [search]);

  useEffect(() => {
    async function fetchData() {
      try {
        const result = await getPriceTable(id);
        setData(result);
      } catch (error) {
        console.error('Erro ao buscar dados:', error);
      }
    }

    fetchData();
  }, [id]);

  async function handleUpdate(data) {
    setShowUpdatePriceModal(true);
    return data;
  }

  function handleCancelPriceUpdate() {
    setShowUpdatePriceModal(false);
  }

  const deletePriceTableMutation = useMutation({
    mutationFn: (id: string) => deletePriceTable(id),
    onError: (error) => toast.error(error.toString()),
    onSuccess: () => {
      setShowConfirmDeletePriceTableModal(false);
      setShowSuccessDeletePriceTableModal(true);
    }
  });

  function handleDeletePriceTable(data: IListPriceTableFront) {
    setPriceData(data);
    setShowConfirmDeletePriceTableModal(true);
  }

  function handleOnCloseConfirmDeleteModal() {
    setPriceData(null);
    setShowConfirmDeletePriceTableModal(false);
  }

  function handleSubmitDeletePriceTable() {
    deletePriceTableMutation.mutate(priceData.id);
  }

  function handleOnCloseSuccessDeletePriceTableModal() {
    setPriceData(null);
    queryClient.invalidateQueries(['prices']);
    setShowSuccessDeletePriceTableModal(false);
    router.push('/prices/list');
  }

  function handleUpdatePrice() {
    router.back();
  }

  return {
    searchId,
    setSearchId,
    search,
    setSearch,
    handleUpdate,
    data: data.id
      ? data.company_price_tables.length !== 0
        ? data.company_price_tables?.map((companyPriceTable) => ({
            id: companyPriceTable.id,
            priceTableId: data.id,
            name: data.title,
            validityAt: new Date(companyPriceTable.expired_at),
            recordingAt: new Date(data.created_at),
            updated_at: new Date(data.updated_at)
          }))
        : [
            {
              id: data.id,
              name: data.title,
              validityAt: undefined,
              recordingAt: new Date(data.created_at),
              updated_at: new Date(data.updated_at)
            }
          ]
      : [],
    handleUpdatePrice,
    showUpdatePriceModal,
    handleCancelPriceUpdate,
    priceData,
    handleDeletePriceTable,
    showConfirmDeletePriceTableModal,
    handleOnCloseConfirmDeleteModal,
    handleSubmitDeletePriceTable,
    handleOnCloseSuccessDeletePriceTableModal,
    showSuccessDeletePriceTableModal,
    deleteIsLoading: deletePriceTableMutation.isLoading,
    handleBack: () => router.back(),
    services: serviceFilter
      ? serviceFilter
      : data.service_items
        ? data.service_items.map((serviceItem) => ({
            priceTableId: data.id,
            id: serviceItem.external_id,
            updated_at: new Date(serviceItem.updated_at),
            recordingAt: new Date(),
            city: serviceItem.service_item_price?.city?.name || undefined,
            state: serviceItem.service_item_price?.state?.name || undefined,
            costs: serviceItem.service_item_cost_price?.map((cost) => ({
              id: cost.id,
              price: cost.price
            })),
            hours: {
              id: serviceItem.service_item_price.id,
              price: serviceItem.service_item_price.price
            },
            service: serviceItem.title
          }))
        : [],
    ids: data.service_items
      ? data.service_items.map((serviceItem) => ({
          id: serviceItem.id,
          label: serviceItem.external_id
        }))
      : [],
    breadCrumbs: [
      { name: 'Página inicial', link: '/' },
      { name: 'Lista de Preço', link: '/prices/list' },
      { name: 'Edição', link: '/prices/' + id }
    ]
  };
};
