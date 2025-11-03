import { useState } from 'react';

import { useProjectRoles, useProjects } from '@/hooks/useProject';
import { useCreateUser, useUser } from '@/hooks/useUser';

const defaultValue = {
  name: '',
  email: '',
  projects: undefined as any,
  shareGovernance: false,
  role: 'OWNER' as 'OWNER' | 'VISITOR'
};

export const useCreateCustomer = (companyId: string) => {
  const { user } = useUser();
  const [form, setForm] = useState(defaultValue);
  const createUser = useCreateUser();
  const { projects = [] } = useProjects({ companyId });

  function handleOnChange(type: string, value: string | { id: string; title?: string } | boolean) {
    setForm((prev) => ({ ...prev, [type]: value }));
  }

  function disabled() {
    if (!form.name || !form.email || !form.role) {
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
      projectIds: form.projects?.map((project) => project.id),
      companyId: form.shareGovernance ? user.company.id : undefined
    };

    createUser.mutate(data);
  }

  return {
    form,
    projects,
    disabled: disabled(),
    isLoading: createUser.isLoading,

    handleSubmit,
    handleOnChange,
    handleResetForm: () => setForm(defaultValue)
  };
};
