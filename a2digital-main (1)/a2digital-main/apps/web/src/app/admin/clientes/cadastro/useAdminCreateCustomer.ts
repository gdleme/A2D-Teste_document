import { useState } from 'react';

import { useProjectRoles, useProjects } from '@/hooks/useProject';
import { useCreateUser } from '@/hooks/useUser';

const defaultValue = {
  name: '',
  email: '',
  projects: undefined as any,
  shareGovernance: false,
  role: null as 'OWNER' | 'ADMIN' | 'VISITOR',
  company: null as { id: string; title: string }
};

export const useAdminCreateCustomer = () => {
  const [form, setForm] = useState(defaultValue);

  const createUser = useCreateUser();
  const { projects = [] } = useProjects({ per: 999999, companyId: form.company?.id });
  function handleOnChange(type: string, value: string | { id: string; title?: string } | boolean) {
    if (value === 'ADMIN') {
      setForm((prev) => ({ ...prev, shareGovernance: false }));
    }

    setForm((prev) => ({ ...prev, [type]: value }));
  }

  function disabled() {
    if (!form.name || !form.email || form.role === null) {
      return false;
    }

    return true;
  }

  function handleSubmit() {
    const data = {
      name: form.name,
      role: form.role,
      email: form.email,
      projectRole: form.role,
      shareGovernance: form.shareGovernance,
      companyId: form.role === 'ADMIN' || form.shareGovernance ? form.company.id : undefined,
      projectIds: form.role === 'ADMIN' ? [] : form.projects?.map((project) => project.id)
    };

    createUser.mutate(data);
  }

  return {
    projects,
    form,
    disabled: disabled(),
    isLoading: createUser.isLoading,

    handleOnChange,
    handleSubmit: handleSubmit,
    handleResetForm: () => setForm(defaultValue)
  };
};
