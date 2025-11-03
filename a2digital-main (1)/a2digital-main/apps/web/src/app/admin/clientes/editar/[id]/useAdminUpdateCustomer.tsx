import type { AutocompleteOptionProps } from '@/components/Inputs/Autocomplete';
import { useCompanies } from '@/hooks/useCompany';
import { useUpdateUser } from '@/hooks/useUser';
import type { User } from '@/schemas';
import { useState } from 'react';

export const useAdminUpdateCustomer = (user: User) => {
  const [role, setRole] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [form, setForm] = useState({
    name: user.name || '',
    email: user.email || '',
    projectOwners: user.projects?.filter((project) => project.role === 'OWNER') || [],
    company: user.company ? { id: user.company?.id, name: user.company?.name } : null,
    projectVisitors: user.projects?.filter((project) => project.role === 'VISITOR') || []
  });

  const { companies = [] } = useCompanies();

  const updateUser = useUpdateUser();

  function handleChange(type: string, value: string | { id: string; title?: string }) {
    setForm((prev) => ({ ...prev, [type]: value }));
  }

  function handleResetForm() {
    setForm({
      name: user.name || '',
      email: user.email || '',
      projectOwners: user.projects?.filter((project) => project.role === 'OWNER') || [],
      company: user.company ? { id: user.company?.id, name: user.company?.name } : null,
      projectVisitors: user.projects?.filter((project) => project.role === 'VISITOR') || []
    });
  }

  function disabled() {
    return !form.name || !form.email;
  }

  function handleSubmit() {
    const data = {
      id: user.id,
      name: form.name,
      email: form.email,
      role: user.role,
      companyId: form.company?.id,
      projects: [
        ...form.projectOwners.map((project) => ({
          projectId: project.id,
          projectRole: 'OWNER'
        })),
        ...form.projectVisitors.map((project) => ({
          projectId: project.id,
          projectRole: 'VISITOR'
        }))
      ]
    };

    updateUser.mutate(data);
  }

  function handleOpenModal(value: string) {
    setRole(value);
    setOpenModal(true);
  }

  function handleAddProject(values: AutocompleteOptionProps[]) {
    const newData: any = values.map((value) => ({
      id: value.id,
      title: value.title,
      role
    }));

    setForm((prev) => {
      const currentList = role === 'OWNER' ? prev.projectOwners : prev.projectVisitors;

      const uniqueData = newData.filter(
        (newItem) => !currentList.some((item) => item.id === newItem.id)
      );

      const updatedList = [...currentList, ...uniqueData];

      if (role === 'OWNER') {
        return { ...prev, projectOwners: updatedList };
      } else {
        return { ...prev, projectVisitors: updatedList };
      }
    });

    setRole('');
    setOpenModal(false);
  }

  function handleRemoveProject(id: string, role: string) {
    setForm((prev) => {
      if (role === 'OWNER' && prev.projectOwners.length > 1) {
        const updatedOwners = prev.projectOwners.filter((project) => project.id !== id);
        return { ...prev, projectOwners: updatedOwners };
      } else if (role === 'VISITOR' && prev.projectVisitors.length > 1) {
        const updatedVisitors = prev.projectVisitors.filter((project) => project.id !== id);
        return { ...prev, projectVisitors: updatedVisitors };
      }
      return prev;
    });
  }

  return {
    form,
    setForm,
    companies,
    openModal,
    setOpenModal,
    isLoading: updateUser.isLoading,

    projectsOwner: user.projects?.filter((project) => project.role === 'OWNER') || [],
    projectsVisitor: user.projects?.filter((project) => project.role === 'VISITOR') || [],

    handleChange,
    handleSubmit,
    handleOpenModal,
    handleResetForm,
    handleAddProject,
    handleRemoveProject,
    disabled: !disabled(),
    projectExistsIds: [
      ...form.projectOwners.map((project) => project.id),
      ...form.projectVisitors.map((project) => project.id)
    ]
  };
};
