import { useState } from 'react';

import type { AutocompleteOptionProps } from '@/components/Inputs/Autocomplete';
import { useProjects } from '@/hooks/useProject';
import { useUpdateUser } from '@/hooks/useUser';
import type { User } from '@/schemas';
import { toast } from 'react-toastify';

export const useUpdateCustomer = (user: User) => {
  useProjects();
  const [role, setRole] = useState('');

  const [openModal, setOpenModal] = useState(false);
  const [form, setForm] = useState({
    name: user.name,
    role: user.role,
    email: user.email,
    projectOwners: user.projects?.filter((project) => project.role === 'OWNER') || [],
    projectVisitors: user.projects?.filter((project) => project.role === 'VISITOR') || []
  });
  const updateUser = useUpdateUser();

  function handleChange(type: string, value: string | { id: string; title?: string }) {
    if (value === 'ADMIN') {
      setForm((prev) => ({ ...prev, role: null }));
    }

    if (value === 'COWORKER' && form.role !== null) {
      setForm((prev) => ({ ...prev, role: null }));
    }

    setForm((prev) => ({ ...prev, [type]: value }));
  }

  function disabled() {
    if (!form.name || !form.email) {
      return false;
    }

    return true;
  }

  function handleSubmit() {
    const data = {
      id: user.id,
      name: form.name,
      email: form.email,
      role: user.role,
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

    updateUser.mutate(data, { onSuccess: () => toast.success('Cliente atualizado com sucesso!') });
  }

  function handleOpenModal(value: string) {
    setRole(value);
    setOpenModal(true);
  }

  function handleResetForm() {
    setForm({
      name: user.name,
      role: user.role,
      email: user.email,
      projectOwners: user.projects?.filter((project) => project.role === 'OWNER') || [],
      projectVisitors: user.projects?.filter((project) => project.role === 'VISITOR') || []
    });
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
    openModal,
    setOpenModal,
    disabled: disabled(),
    isLoading: updateUser.isLoading,

    projectsOwner: user.projects?.filter((project) => project.role === 'OWNER') || [],
    projectsVisitor: user.projects?.filter((project) => project.role === 'VISITOR') || [],

    handleChange,
    handleSubmit,
    handleResetForm,
    handleOpenModal,
    handleAddProject,
    handleRemoveProject,
    projectExistsIds: [
      ...form.projectOwners.map((project) => project.id),
      ...form.projectVisitors.map((project) => project.id)
    ]
  };
};
