import type React from 'react';
import { useEffect, useRef, useState } from 'react';

import * as Styled from './styles';

import { Button } from '@/components/Buttons/Button';
import { ButtonIcon } from '@/components/Buttons/ButtonIcon';
import { ExportIcon, SearchIcon } from '@/components/Icon/Icons';
import { RenderConditional } from '@/components/RenderConditional';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { NewCard } from '@/components/ui/ContainerLayout';
import { useDebounce } from '@/hooks/useDebounce';

interface CardNewTableProps<T> {
  data: T[];
  title: string;
  isLoading: boolean;
  description: string;
  onClickTitle?: string;
  onClick?: () => void;
  numberOfRows?: number;
  hasOnClickIcon?: boolean;
  secondButtonTitle?: string;
  style?: React.CSSProperties;
  secondButtonClick?: () => void;
  buttonStyle?: React.CSSProperties;
  checkBoxStyle?: React.CSSProperties;
  onChangeSearch?: (value: string) => void;
  onExport?: (type: 'CSV' | 'PDF') => void;
  columns: ResponsiveTableColumnsProps<T>[];
  onSelectionChange?: (value: string[]) => void;
}

export function CardNewTable<T>(props: CardNewTableProps<T>) {
  const [search, setSearch] = useState(undefined);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [positionModal, setPositionModal] = useState<null | { top: number; left: number }>(null);

  const debounce = useDebounce(search, 500);

  useEffect(() => {
    if (debounce !== undefined) {
      props.onChangeSearch && props.onChangeSearch(debounce);
    }
  }, [debounce]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setPositionModal(null);

        setShowExportModal(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  function handleSubmit(event: React.MouseEvent<HTMLElement>) {
    const { top, left } = event.currentTarget.getBoundingClientRect();
    setPositionModal({ top, left });

    setShowExportModal(true);
  }

  useEffect(() => {
    const handleScroll = () => {
      if (showExportModal && modalRef.current) {
        setPositionModal(null);

        setShowExportModal(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [showExportModal]);

  return (
    <NewCard style={{ padding: 20, ...props.style }}>
      <Styled.Header>
        <div>
          <Styled.Title>{props.title}</Styled.Title>
          <Styled.Description>{props.description}</Styled.Description>
        </div>

        <div style={{ display: 'flex', gap: 16 }}>
          <RenderConditional conditional={!!props?.onChangeSearch}>
            <Styled.InputSearch>
              <Styled.Input
                value={search}
                placeholder="Pesquisar"
                onChange={(event) => setSearch(event.target.value)}
              />
              <SearchIcon />
            </Styled.InputSearch>
          </RenderConditional>
          <Styled.ButtonExport onClick={handleSubmit}>
            <ExportIcon /> Exportar
          </Styled.ButtonExport>

          <RenderConditional conditional={showExportModal}>
            <Styled.ExportModal
              ref={modalRef}
              style={{ top: positionModal?.top + 40, left: positionModal?.left }}
            >
              <p>Exportar como ➜</p>
              <Styled.ButtonExportCSV onClick={() => props.onExport('CSV')}>
                CSV
              </Styled.ButtonExportCSV>
              <Styled.ButtonExportPDF onClick={() => props.onExport('PDF')}>
                PDF
              </Styled.ButtonExportPDF>
            </Styled.ExportModal>
          </RenderConditional>

          <RenderConditional conditional={!!props?.onClickTitle}>
            <RenderConditional conditional={props?.hasOnClickIcon}>
              <ButtonIcon onClick={props?.onClick} style={props.buttonStyle}>
                {props?.onClickTitle}
              </ButtonIcon>
            </RenderConditional>

            <RenderConditional conditional={!props?.hasOnClickIcon}>
              <Button onClick={props?.onClick}>{props?.onClickTitle}</Button>
            </RenderConditional>
          </RenderConditional>

          <RenderConditional conditional={!!props.secondButtonTitle}>
            <Button onClick={props?.secondButtonClick}>{props?.secondButtonTitle}</Button>
          </RenderConditional>
        </div>
      </Styled.Header>
      <ResponsiveTable
        rows={props.data}
        columns={props.columns}
        isLoading={props.isLoading}
        numberOfRows={props.numberOfRows}
        checkBoxStyle={props.checkBoxStyle}
        onSelectionChange={props.onSelectionChange}
      />
    </NewCard>
  );
}
