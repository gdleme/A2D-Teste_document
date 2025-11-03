import { DeleteIcon, DownloadIcon, EditIcon, ViewIcon } from '@/components/Icon/Icons';
import { Status } from '@/components/Status';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { useCompanies } from '@/hooks/useCompany';
import { usePriceTables } from '@/hooks/usePrice';
import type { Company } from '@/schemas';
import type { IListPriceTables, IListPriceTablesData } from '@/schemas/PriceTable';
import { ROUTERS } from '@/schemas/Routes';
import { deletePriceTables, getDownloadPriceTable } from '@/services/priceTableService';
import moment from 'moment';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';

export const useListPrices = (initialPriceTables: IListPriceTables) => {
  const router = useRouter();
  const popperRef = useRef<HTMLDivElement | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [calendarIsOpen, setCalendarIsOpen] = useState(false);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const priceTableRef = useRef<IListPriceTablesData | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [showConfirmDeleteModal, setShowConfirmDeleteModal] = useState(false);
  const [companyName, setCompanyName] = useState<string | undefined>(undefined);
  const formatted = (data: Company[]) => {
    return data.map((company) => ({
      id: company.id,
      name: company.name
    }));
  };

  const { companies = [] } = useCompanies({ enabled: true }, formatted);
  const { priceTables, isLoading } = usePriceTables(
    {
      title: companyName,
      expiredAt: endDate ? new Date(endDate) : undefined,
      createdAt: startDate ? new Date(startDate) : undefined
    },
    initialPriceTables
  );

  const handleDateButtonClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'date-popper' : undefined;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        !calendarIsOpen &&
        popperRef.current &&
        !popperRef.current.contains(event.target as Node)
      ) {
        setAnchorEl(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [calendarIsOpen]);

  async function handleDownload(data) {
    try {
      await getDownloadPriceTable(data.id, data.name);
    } catch {
      toast.error('Erro ao realizar o download da tabela de preços');
    }
  }

  const handleDelete = (data: IListPriceTablesData) => {
    priceTableRef.current = data;
    setShowConfirmDeleteModal(true);
  };

  const columns: ResponsiveTableColumnsProps<
    IListPriceTablesData & { expired_at: Date | undefined }
  >[] = [
    {
      key: 'title',
      label: 'Empresa',
      filter: true,
      sortable: true
    },
    {
      key: 'expired_at',
      label: 'Validade',
      filter: true,
      sortable: true,
      cell: (data) => (data?.expired_at ? moment(data.expired_at).format('DD/MM/YYYY') : '#')
    },
    {
      key: 'created_at',
      label: 'Cadastro',
      filter: true,
      sortable: true,
      cell: (data) => moment(data.created_at).format('DD/MM/YYYY')
    },
    {
      key: 'status',
      label: 'Status',
      filter: false,
      sortable: false,
      renderCell: (data) =>
        data.title === 'standard' ? (
          <div style={{ width: 100 }}>
            <Status variant="secondary">Permanente</Status>
          </div>
        ) : moment().isBetween(moment(data.created_at), moment(data.expired_at)) ? (
          <div style={{ width: 100 }}>
            <Status variant="primary">Ativo</Status>
          </div>
        ) : (
          <div style={{ width: 100 }}>
            <Status variant="disabled">Inativo</Status>
          </div>
        )
    },
    {
      key: 'actions',
      label: 'Ações',
      sortable: false,
      actions: [
        {
          key: 'view',
          label: 'Ver',
          icon: () => <ViewIcon />,
          action: (data) => router.push(`${ROUTERS.LIST_PRICE}/${data.id}`)
        },
        {
          key: 'edit',
          label: 'Editar',
          icon: () => <EditIcon />,
          action: (data) => router.push(`${ROUTERS.LIST_PRICE}/${data.id}`)
        },
        {
          key: 'download',
          label: 'Baixar',
          icon: () => <DownloadIcon />,
          action: (data) => handleDownload({ id: data.id, name: data.id })
        },
        {
          key: 'delete',
          label: 'Excluir',
          icon: () => <DeleteIcon />,
          action: (data) => handleDelete(data)
        }
      ]
    }
  ];

  const handleShowSubmitConfirmDelete = async () => {
    if (priceTableRef.current) {
      try {
        await deletePriceTables([priceTableRef.current.id]);

        window.location.reload();
        toast.success('Tabelas de preços excluidas com sucesso!');
      } catch {
        toast.error('Erro ao excluir tabelas de preços.');
      } finally {
        setShowConfirmDeleteModal(false);
      }
    }
  };

  return {
    id,
    open,
    endDate,
    columns,
    anchorEl,
    startDate,
    companies,
    popperRef,
    setEndDate,
    isLoading,
    setCompanyName,
    calendarIsOpen,
    showConfirmDeleteModal,
    priceTables:
      priceTables.data?.map((data) => ({
        ...data,
        expired_at: data.company_price_tables[0]?.expired_at ?? undefined
      })) ?? [],

    setStartDate,
    setCalendarIsOpen,
    setShowConfirmDeleteModal,

    handleDateButtonClick,
    handleShowSubmitConfirmDelete,
    handleCreateListPrice: () => router.push('/prices/create'),
    handleShowBackConfirmDelete: () => setShowConfirmDeleteModal(false),
    handleShowCloseConfirmDelete: () => setShowConfirmDeleteModal(false)
  };
};
