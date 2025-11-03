import { useBulkCreateUser } from '@/hooks/useUser';
import { generateCsv } from '@/services';
import { useRef, useState } from 'react';
import { toast } from 'react-toastify';

export const useBulkCreateCustomer = () => {
  const ref = useRef<HTMLInputElement>(null);
  const [success, setSuccess] = useState([]);
  const [file, setFile] = useState<File | null>(null);

  const bulkCreateUser = useBulkCreateUser();

  async function handleDownload() {
    const fileName = 'generate-exemple-customer';

    await generateCsv(fileName);
  }

  function handleSubmit() {
    bulkCreateUser.mutate(file, {
      onSuccess: (data) => {
        if (data['imported_quantity'] !== 0) {
          setSuccess(data['users_success']);
        }

        if (data['not_imported_quantity'] === 1) {
          toast.error(
            data['failed_imports']
              .map(
                (item) =>
                  `${item['email']}: ${item['reason'] === 'E-mail already exists' ? 'E-mail já existe' : item['reason']}`
              )
              .join(', ')
          );
        }
      }
    });
  }

  return {
    ref,
    file,
    success,
    isLoading: bulkCreateUser.isLoading,

    setFile,

    handleSubmit,
    handleDownload
  };
};
