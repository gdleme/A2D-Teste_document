import { useRouter, useSearchParams } from 'next/navigation';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';

import * as Styled from './styles';

import { RenderConditional } from '@/components';
import {
  AddressIcon,
  BranchesIcon,
  CorporateNameIcon,
  LegalTypeIcon,
  LicensingIcon,
  OwnershipAndManagementIcon,
  SharedCapitalIcon,
  SocialObjectIcon,
  StatusIcon
} from '@/components/Icon/Icons';
import { NewCard } from '@/components/ui/ContainerLayout';
import { NewDescription } from '@/components/ui/Title';
import { useUser } from '@/hooks/useUser';
import { ROUTERS } from '@/schemas/Routes';

interface GovernanceHeaderProps {
  title: string;
  hasHistory?: boolean;
  hasExportPDF?: boolean;
  showExportModal: boolean;
  titleStyle?: React.CSSProperties;
  prependComponent?: React.ReactNode;
  setShowExportModal: (value: boolean) => void;
  handleExporTable: (type: 'CSV' | 'PDF') => void;
}

export function GovernanceHeader({
  title,
  titleStyle,
  showExportModal,
  handleExporTable,
  setShowExportModal,
  hasHistory = false,
  hasExportPDF = true,
  prependComponent = null
}: GovernanceHeaderProps) {
  const { user } = useUser();
  const router = useRouter();
  const searchParams = useSearchParams();
  const modalRef = useRef<HTMLDivElement | null>(null);
  const modalHistoryRef = useRef<HTMLDivElement | null>(null);

  const [showModalHistory, setShowModalHistory] = useState(false);
  const [modalPosition, setModalPosition] = useState<{ top: number; left: number } | null>(null);
  const [modalHistoryPosition, setModalHistoryPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);

  const handleShowExport = (event: React.MouseEvent) => {
    const { top, left } = event.currentTarget.getBoundingClientRect();

    setModalPosition({ top, left });

    setShowExportModal(true);
  };

  const handlerOtherHistory = (event: React.MouseEvent) => {
    const { top, left } = event.currentTarget.getBoundingClientRect();

    setModalHistoryPosition({ top, left });

    setShowModalHistory(true);
  };

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setShowExportModal(false);
      }

      if (modalHistoryRef.current && !modalHistoryRef.current.contains(event.target)) {
        setShowModalHistory(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (searchParams.get('id') && !hasHistory) {
      if (user?.type === 'A2') {
        router.prefetch(`${ROUTERS.GOVERNANCE.ADMIN_VIEW_CNAES}?id=${searchParams.get('id')}`);

        router.prefetch(`${ROUTERS.GOVERNANCE.ADMIN_VIEW_BRANCHES}?id=${searchParams.get('id')}`);

        router.prefetch(
          `${ROUTERS.GOVERNANCE.ADMIN_VIEW_MANAGEMENTS}?id=${searchParams.get('id')}`
        );

        router.prefetch(`${ROUTERS.GOVERNANCE.ADMIN_VIEW_ADDRESS}?id=${searchParams.get('id')}`);

        router.prefetch(
          `${ROUTERS.GOVERNANCE.ADMIN_VIEW_COMPANY_TYPE}?id=${searchParams.get('id')}`
        );

        router.prefetch(`${ROUTERS.GOVERNANCE.ADMIN_VIEW_LEGAL_NAME}?id=${searchParams.get('id')}`);

        router.prefetch(`${ROUTERS.GOVERNANCE.ADMIN_VIEW_PURPOSE}?id=${searchParams.get('id')}`);

        router.prefetch(`${ROUTERS.GOVERNANCE.ADMIN_VIEW_LICENSE}?id=${searchParams.get('id')}`);

        router.prefetch(
          `${ROUTERS.GOVERNANCE.ADMIN_VIEW_SHARE_CAPITAL}?id=${searchParams.get('id')}`
        );
      } else if (user?.type === 'CUSTOMER') {
        router.prefetch(`${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_CNAES}?id=${searchParams.get('id')}`);

        router.prefetch(
          `${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_MANAGEMENTS}?id=${searchParams.get('id')}`
        );

        router.prefetch(
          `${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_BRANCHES}?id=${searchParams.get('id')}`
        );

        router.prefetch(`${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_ADDRESS}?id=${searchParams.get('id')}`);

        router.prefetch(
          `${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_COMPANY_TYPE}?id=${searchParams.get('id')}`
        );

        router.prefetch(
          `${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_LEGAL_NAME}?id=${searchParams.get('id')}`
        );

        router.prefetch(`${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_PURPOSE}?id=${searchParams.get('id')}`);

        router.prefetch(`${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_LICENSE}?id=${searchParams.get('id')}`);

        router.prefetch(
          `${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_SHARE_CAPITAL}?id=${searchParams.get('id')}`
        );
      }
    }
  }, [hasHistory, user]);

  const id = searchParams.get('id');

  function handleSubmit(admin: string, customer: string) {
    router.push((user?.type === 'A2' ? admin : customer) + '?id=' + id);
  }

  return (
    <NewCard
      style={{ padding: '20px', display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center' }}
    >
      <NewDescription styles={{ flex: 1, color: '#EB6209', ...titleStyle }}>{title}</NewDescription>
      {prependComponent}
      <Styled.Button style={{ minWidth: 120 }} onClick={handleShowExport}>
        Exportar
      </Styled.Button>
      <RenderConditional conditional={showExportModal}>
        <Styled.ExportModal
          ref={modalRef}
          style={{ top: modalPosition?.top + 42, left: modalPosition?.left }}
        >
          <p>Exportar como ➜</p>
          <Styled.ButtonExportCSV onClick={() => handleExporTable('CSV')}>
            CSV
          </Styled.ButtonExportCSV>
          <RenderConditional conditional={hasExportPDF}>
            <Styled.ButtonExportPDF onClick={() => handleExporTable('PDF')}>
              PDF
            </Styled.ButtonExportPDF>
          </RenderConditional>
        </Styled.ExportModal>
      </RenderConditional>
      <RenderConditional conditional={!hasHistory}>
        <Styled.Button style={{ minWidth: 232 }} onClick={handlerOtherHistory}>
          Outros históricos
        </Styled.Button>
      </RenderConditional>

      <RenderConditional conditional={showModalHistory}>
        <Styled.HistoryMenuModal
          ref={modalHistoryRef}
          style={{ top: modalHistoryPosition?.top, left: modalHistoryPosition?.left }}
        >
          <Styled.HistoryMenuTitle style={{ textAlign: 'center' }}>
            Outros Históricos
          </Styled.HistoryMenuTitle>

          <Styled.HistoryMenuItems>
            <Styled.HistoryMenuItem
              onClick={() =>
                handleSubmit(
                  ROUTERS.GOVERNANCE.ADMIN_VIEW_LEGAL_NAME,
                  ROUTERS.GOVERNANCE.CUSTOMER_VIEW_LEGAL_NAME
                )
              }
            >
              <StatusIcon />
              Status
            </Styled.HistoryMenuItem>

            <Styled.HistoryMenuItem
              onClick={() =>
                handleSubmit(
                  ROUTERS.GOVERNANCE.ADMIN_VIEW_LEGAL_NAME,
                  ROUTERS.GOVERNANCE.CUSTOMER_VIEW_LEGAL_NAME
                )
              }
            >
              <CorporateNameIcon />
              Razão Social
            </Styled.HistoryMenuItem>

            <Styled.HistoryMenuItem
              onClick={() =>
                handleSubmit(
                  ROUTERS.GOVERNANCE.ADMIN_VIEW_SHARE_CAPITAL,
                  ROUTERS.GOVERNANCE.CUSTOMER_VIEW_SHARE_CAPITAL
                )
              }
            >
              <SharedCapitalIcon />
              Capital Social
            </Styled.HistoryMenuItem>

            <Styled.HistoryMenuItem
              onClick={() =>
                handleSubmit(
                  ROUTERS.GOVERNANCE.ADMIN_VIEW_ADDRESS,
                  ROUTERS.GOVERNANCE.CUSTOMER_VIEW_ADDRESS
                )
              }
            >
              <AddressIcon />
              Endereço
            </Styled.HistoryMenuItem>

            <Styled.HistoryMenuItem
              onClick={() =>
                handleSubmit(
                  ROUTERS.GOVERNANCE.ADMIN_VIEW_COMPANY_TYPE,
                  ROUTERS.GOVERNANCE.CUSTOMER_VIEW_COMPANY_TYPE
                )
              }
            >
              <LegalTypeIcon />
              Tipo Jurídico
            </Styled.HistoryMenuItem>

            <Styled.HistoryMenuItem
              onClick={() =>
                handleSubmit(
                  ROUTERS.GOVERNANCE.ADMIN_VIEW_COMPANY_TYPE,
                  ROUTERS.GOVERNANCE.CUSTOMER_VIEW_COMPANY_TYPE
                )
              }
            >
              <LegalTypeIcon />
              NIRE
            </Styled.HistoryMenuItem>

            <Styled.HistoryMenuItem
              onClick={() =>
                handleSubmit(
                  ROUTERS.GOVERNANCE.ADMIN_VIEW_STATE_REGISTRATION,
                  ROUTERS.GOVERNANCE.CUSTOMER_VIEW_STATE_REGISTRATION
                )
              }
            >
              <LegalTypeIcon />
              Inscrição Estadual
            </Styled.HistoryMenuItem>

            <Styled.HistoryMenuItem
              onClick={() =>
                handleSubmit(
                  ROUTERS.GOVERNANCE.ADMIN_VIEW_PURPOSE,
                  ROUTERS.GOVERNANCE.CUSTOMER_VIEW_PURPOSE
                )
              }
            >
              <SocialObjectIcon />
              Objeto Social
            </Styled.HistoryMenuItem>

            <Styled.HistoryMenuItem
              onClick={() =>
                handleSubmit(
                  ROUTERS.GOVERNANCE.ADMIN_VIEW_CNAES,
                  ROUTERS.GOVERNANCE.CUSTOMER_VIEW_CNAES
                )
              }
            >
              <SocialObjectIcon />
              CNAES
            </Styled.HistoryMenuItem>

            <Styled.HistoryMenuItem
              onClick={() =>
                handleSubmit(
                  ROUTERS.GOVERNANCE.ADMIN_VIEW_MANAGEMENTS,
                  ROUTERS.GOVERNANCE.CUSTOMER_VIEW_MANAGEMENTS
                )
              }
            >
              <OwnershipAndManagementIcon />
              Titularidade e Gestão
            </Styled.HistoryMenuItem>

            <Styled.HistoryMenuItem
              onClick={() =>
                handleSubmit(
                  ROUTERS.GOVERNANCE.ADMIN_VIEW_BRANCHES,
                  ROUTERS.GOVERNANCE.CUSTOMER_VIEW_BRANCHES
                )
              }
            >
              <BranchesIcon />
              Filiais
            </Styled.HistoryMenuItem>

            <Styled.HistoryMenuItem
              onClick={() =>
                handleSubmit(
                  ROUTERS.GOVERNANCE.ADMIN_VIEW_LICENSE,
                  ROUTERS.GOVERNANCE.CUSTOMER_VIEW_LICENSE
                )
              }
            >
              <LicensingIcon />
              Licenciamento
            </Styled.HistoryMenuItem>
          </Styled.HistoryMenuItems>
        </Styled.HistoryMenuModal>
      </RenderConditional>

      <Styled.ButtonLink
        href={
          user
            ? `${user?.type === 'A2' ? ROUTERS.GOVERNANCE.ADMIN_VIEW : ROUTERS.GOVERNANCE.CUSTOMER_VIEW}/${searchParams.get('id')}`
            : '#'
        }
      >
        Ver governança
      </Styled.ButtonLink>
    </NewCard>
  );
}
