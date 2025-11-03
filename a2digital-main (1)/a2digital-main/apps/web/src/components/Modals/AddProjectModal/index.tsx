import { Modal } from '@mui/material';
import './styles.css';
import { Autocomplete, type AutocompleteOptionProps } from '@/components/Inputs/Autocomplete';
import { RenderConditional } from '@/components/RenderConditional';
import { CustomSpinner } from '@/components/Spinner';
import { useCompanies } from '@/hooks/useCompany';
import { useProjects } from '@/hooks/useProject';
import { useUser } from '@/hooks/useUser';
import type { Company } from '@/schemas';
import { useState } from 'react';

interface Props {
  open: boolean;
  onClose: () => void;
  type: 'CUSTOMER' | 'ADMIN';
  projectExistsIds: string[];
  onSubmit: (value: AutocompleteOptionProps[]) => void;
}
export function AddProjectModal({ onClose, open, onSubmit, type, projectExistsIds = [] }: Props) {
  const [company, setCompany] = useState<Company | null>(null);

  const { companies } = useCompanies({ enabled: type === 'ADMIN' });
  const [selected, setSelected] = useState<AutocompleteOptionProps[] | null>(undefined);
  const { projects = [], isLoading } = useProjects(
    type === 'CUSTOMER' ? {} : { companyId: company?.id }
  );

  function handleSubmit() {
    onSubmit(selected);
    setSelected(undefined);
    setCompany(null);
  }

  return (
    <Modal open={open} onClose={onClose}>
      <div className="add-project-modal-container">
        <p>Incluir novos projetos</p>

        <RenderConditional conditional={type === 'ADMIN'}>
          <div style={{ width: '100%', margin: '20px 0 10px' }}>
            <Autocomplete
              value={company}
              options={companies}
              placeholder="Selecione o cliente netoffice"
              onChange={(value) => setCompany(value as Company)}
            />
          </div>
        </RenderConditional>

        <div style={{ width: '100%', marginTop: 10 }}>
          <RenderConditional conditional={!isLoading}>
            <Autocomplete
              multiple={true}
              value={selected as any}
              placeholder="Selecione os projetos"
              onChange={(value) => setSelected(value as any)}
              options={projects.filter((project) => !projectExistsIds.includes(project.id))}
            />
          </RenderConditional>
          <RenderConditional conditional={isLoading && !!company?.id}>
            <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
              <CustomSpinner />
            </div>
          </RenderConditional>
        </div>

        <div className="button-groups">
          <button onClick={onClose}>CANCELAR</button>
          <button onClick={handleSubmit}>CONFIRMAR</button>
        </div>
      </div>
    </Modal>
  );
}
