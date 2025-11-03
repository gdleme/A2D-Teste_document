import { getCompanies } from '@/services';
import { bulkCreatePriceTable } from '@/services/priceTableService';
import { sortedNames } from '@/utils';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

export interface CreatePriceList {
  file: Blob;
  company: Company;
  publicationDate: string;
  expirationDate: string;
}

export interface Company {
  id: string;
  label: string;
}

export const useNewListPrice = () => {
  const form = useForm();
  const router = useRouter();
  const [file, setFile] = useState<FileList>();
  const [checkout, setCheckout] = useState('none');
  const [isLoading, setIsLoading] = useState(false);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [displayExpirationDateCalendar, setDisplayExpirationDateCalendar] = useState(false);
  const [displayPublicationDateCalendar, setDisplayPublicationDateCalendar] = useState(false);
  const [showSuccessServiceModal, setShowSuccessServiceModal] = useState(false);
  const disabled =
    (checkout === 'Customer' ? form.watch('company')?.id : checkout === 'A2' && file?.length > 0) &&
    form.watch('publicationDate') &&
    form.watch('expirationDate');

  useEffect(() => {
    async function fetchCompanies() {
      try {
        const companiesData = await getCompanies();
        setCompanies(companiesData.map((item) => ({ id: item.id, label: item.name })));
      } catch {
        toast.error('Erro ao obter empresas');
      }
    }

    fetchCompanies();
  }, []);

  const handleSubmit = async () => {
    const formData = form.getValues();

    const companyId = formData?.company?.id;
    const expirationDate = formData?.expirationDate;
    const publicationDate = formData?.publicationDate;

    const data = {
      file: file[0],
      form: {
        companyId,
        expirationDate,
        publicationDate
      }
    };

    try {
      setIsLoading(true);
      await bulkCreatePriceTable(data);

      toast.success('Tabela de preços criada com sucesso.');
      router.replace('/prices/list');
    } catch {
      toast.error('Erro ao criar tabela de preços. Tente novamente mais tarde.');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    form,
    setFile,
    checkout,
    disabled,
    isLoading,
    setCheckout,
    showSuccessServiceModal,
    setShowSuccessServiceModal,
    companies: companies.map((item) => ({ id: item.id, label: item.label })).sort(sortedNames),
    displayExpirationDateCalendar,
    displayPublicationDateCalendar,
    setDisplayExpirationDateCalendar,
    setDisplayPublicationDateCalendar,
    handleSubmit: form.handleSubmit(handleSubmit),
    breadCrumbs: [
      { name: 'Página inicial', link: '/' },
      { name: 'Lista de Preço', link: '/prices/list' },
      { name: 'Nova lista', link: '/prices/create' }
    ]
  };
};
