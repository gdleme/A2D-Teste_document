import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import * as Styled from './styles';

import { RenderConditional } from '@/components';
import { ArrowDropDownIcon, CheckIcon } from '@/components/Icon/Icons';
import type { Governance } from '@/schemas/Governance';

interface GovernanceIncludeMenuProps {
  className?: string;
  governance: Governance;
  setShowForm?: (showForm: boolean) => void;
  selected: { id: string; title: string }[];
  setSelected: (value: { id: string; title: string }[]) => void;
  handleSubmit?: (values: { id: string; title: string }[]) => void;
}

export function GovernanceIncludeMenu({
  setSelected,
  selected,
  className,
  handleSubmit,
  governance
}: GovernanceIncludeMenuProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const menuRef = useRef<HTMLDivElement>(null);
  const [showMenu, setShowMenu] = useState(false);
  const [options, setOptions] = useState(governanceIncludeOptions);

  function handleSubmitForm() {
    setShowMenu(false);

    const params = new URLSearchParams(searchParams.toString());
    const items = [...selected];
    params.delete('option');

    items.forEach((opt) => params.append('option', opt.id));

    router.push(`?${params.toString()}`, { scroll: false });

    handleSubmit && handleSubmit(items);
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (governance) {
      const data = options.filter((item) => {
        const shouldRemove =
          item.id === 'municipal-registration' && governance.is_active_state_registration;

        return !shouldRemove;
      });

      setOptions(data);
    }
  }, [governance]);

  function toggleSelect(item: { id: string; title: string }) {
    const exists = selected.some((s) => s.id === item.id);

    let updatedOptions: { id: string; title: string }[];

    if (exists) {
      updatedOptions = selected.filter((s) => s.id !== item.id);
    } else {
      updatedOptions = [...selected, item];
    }

    setSelected(updatedOptions);
  }

  return (
    <Styled.ContainerIncludeMenu ref={menuRef} show={showMenu} className={className}>
      <Styled.ToggleMenu onClick={() => setShowMenu((prev) => !prev)}>
        Escolha o tipo de dado a ser incluído{' '}
        <ArrowDropDownIcon
          style={{
            transform: showMenu ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s ease'
          }}
        />
      </Styled.ToggleMenu>

      <RenderConditional conditional={showMenu}>
        <Styled.IncludeMenu show={showMenu}>
          {options.map((item) => (
            <Styled.IncludeItem
              key={item.title}
              onClick={() => toggleSelect(item)}
              selected={selected.some((s) => s.id === item.id)}
            >
              <RenderConditional conditional={selected.some((s) => s.id === item.id)}>
                <CheckIcon />
              </RenderConditional>
              {item.title}
            </Styled.IncludeItem>
          ))}
          <Styled.ButtonForm onClick={handleSubmitForm}>CRIAR FORMULÁRIO</Styled.ButtonForm>
        </Styled.IncludeMenu>
      </RenderConditional>
    </Styled.ContainerIncludeMenu>
  );
}

export const governanceIncludeOptions = [
  {
    id: 'legal-name',
    title: 'Razão Social e Status do CNPJ'
  },
  {
    id: 'share-capital',
    title: 'Capital Social'
  },
  {
    id: 'address',
    title: 'Endereço'
  },
  {
    id: 'company-type',
    title: 'Tipo Jurídico'
  },
  {
    id: 'nire',
    title: 'Nire'
  },
  {
    id: 'municipal-registration',
    title: 'Inscrição Municipal'
  },
  {
    id: 'social-object',
    title: 'Objeto Social'
  },
  {
    id: 'cnaes',
    title: 'CNAES'
  },
  {
    id: 'ownership-and-management',
    title: 'Titularidade e Gestão'
  },
  {
    id: 'branches',
    title: 'Filiais'
  },
  {
    id: 'licenses',
    title: 'Licenças e Alvarás'
  }
];
