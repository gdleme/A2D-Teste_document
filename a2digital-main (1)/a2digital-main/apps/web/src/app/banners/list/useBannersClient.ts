import type { Banner, IListBannersMeta } from '@/schemas/Banner';
import { bannerService } from '@/services/bannerService';
import { dateFormattedForBackend } from '@/utils';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

interface IUseBannersClient {
  banners: Banner[];
}

export const useBannersClient = (_props: IUseBannersClient) => {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [banners, setBanners] = useState<Banner[]>([]);
  const [bannersMeta, setBannerMeta] = useState<IListBannersMeta>({} as IListBannersMeta);
  const [pagination, setPagination] = useState(1);
  const [paginationFilter, setPaginationFilter] = useState(null);
  const [bannersIds, setBannersIds] = useState([]);
  const [showConfirmDeleteModal, setShowConfirmDeleteModal] = useState(false);

  useEffect(() => {
    async function fetchPriceTables() {
      const params = {
        page: pagination,
        title: search ? search : undefined
      };

      try {
        const bannersData = await bannerService.getBanners(params);
        setBanners(bannersData.data);
        setBannerMeta(bannersData.meta);
      } catch (error) {
        console.error('Erro ao obter banners:', error);
      }
    }

    fetchPriceTables();
  }, [search, pagination]);

  if (paginationFilter) {
    setPagination(1);
    setPaginationFilter(false);
  }

  const handleUpdateBanner = async (newRow, oldRow) => {
    if (newRow.unpublished_at && newRow.unpublished_at !== oldRow.unpublished_at) {
      try {
        const result = await bannerService.updateBanner({
          id: oldRow.id,
          alt: oldRow.alt,
          publishedAt: oldRow.published_at,
          unpublishedAt: dateFormattedForBackend(newRow.unpublished_at)
        });

        return result;
      } catch (error) {
        console.error('Erro ao atualizar dados:', error);
      }
    }
  };

  const currentBanners = banners
    ?.filter((banner) => {
      if (banner.permanent) {
        return true;
      }

      const currentDate = new Date();
      const publicationDate = new Date(banner.published_at);
      const expirationDate = new Date(banner.unpublished_at);

      return currentDate === publicationDate || expirationDate >= currentDate;
    })
    .slice(0, 2);

  function handleDelete() {
    setShowConfirmDeleteModal(true);
  }

  const handleShowSubmitConfirmDelete = async () => {
    setShowConfirmDeleteModal(false);

    try {
      await bannerService.deleteBanners(bannersIds);

      window.location.reload();
      toast.success('Banners excluidos com sucesso!');
    } catch {
      toast.error('Erro ao excluir banners.');
    }
  };

  const handleCancelSubmitConfirmDelete = async () => {
    window.location.reload();
  };

  return {
    search,
    setSearch,
    bannersIds,
    setBannersIds,
    bannersMeta,
    setPagination,
    currentBanners,
    banners: banners,
    handleUpdateBanner,
    handleCreateBanner: () => router.push('/banners/create'),
    handleDelete,
    showConfirmDeleteModal,
    setShowConfirmDeleteModal,
    handleShowSubmitConfirmDelete,
    handleCancelSubmitConfirmDelete,
    handleShowConfirmDelete: () => setShowConfirmDeleteModal(true),
    handleShowBackConfirmDelete: () => setShowConfirmDeleteModal(false),
    handleShowCloseConfirmDelete: () => setShowConfirmDeleteModal(false)
  };
};
