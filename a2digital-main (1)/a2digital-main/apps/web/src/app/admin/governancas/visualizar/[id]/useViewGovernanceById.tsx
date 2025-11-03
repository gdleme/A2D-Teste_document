import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';

import { useGovernanceDetailsById, useGovernances } from '@/hooks/useGovernances';
import { useUser } from '@/hooks/useUser';
import type { Governance } from '@/schemas/Governance';
import { ROUTERS } from '@/schemas/Routes';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

interface Select {
  id: string;
  title?: string;
}

export const useViewGovernanceById = (governance: Governance) => {
  const { user } = useUser();
  const router = useRouter();
  const hasAccess = user?.type === 'A2';

  const [showPdf, setShowPdf] = React.useState(false);
  const [selectedGovernance, setSelectedGovernance] = React.useState<Select>(() => ({
    id: governance.id,
    title: cnpjFormatter(governance.cnpj)
  }));

  const { governances = [] } = useGovernances();
  const { data: corporateGovernance, isLoading } = useGovernanceDetailsById(selectedGovernance?.id);

  function handleSubmit(admin: string, customer: string) {
    router.push((hasAccess ? admin : customer) + '?id=' + governance?.id);
  }

  useEffect(() => {
    if (selectedGovernance?.id) {
      if (user?.type === 'A2') {
        router.prefetch(`${ROUTERS.GOVERNANCE.ADMIN_VIEW_CNAES}?id=${selectedGovernance?.id}`);

        router.prefetch(`${ROUTERS.GOVERNANCE.ADMIN_VIEW_BRANCHES}?id=${selectedGovernance?.id}`);

        router.prefetch(
          `${ROUTERS.GOVERNANCE.ADMIN_VIEW_MANAGEMENTS}?id=${selectedGovernance?.id}`
        );

        router.prefetch(`${ROUTERS.GOVERNANCE.ADMIN_VIEW_ADDRESS}?id=${selectedGovernance?.id}`);

        router.prefetch(
          `${ROUTERS.GOVERNANCE.ADMIN_VIEW_COMPANY_TYPE}?id=${selectedGovernance?.id}`
        );

        router.prefetch(`${ROUTERS.GOVERNANCE.ADMIN_VIEW_LEGAL_NAME}?id=${selectedGovernance?.id}`);

        router.prefetch(`${ROUTERS.GOVERNANCE.ADMIN_VIEW_PURPOSE}?id=${selectedGovernance?.id}`);

        router.prefetch(`${ROUTERS.GOVERNANCE.ADMIN_VIEW_LICENSE}?id=${selectedGovernance?.id}`);

        router.prefetch(
          `${ROUTERS.GOVERNANCE.ADMIN_VIEW_SHARE_CAPITAL}?id=${selectedGovernance?.id}`
        );

        router.prefetch(
          `${ROUTERS.GOVERNANCE.ADMIN_VIEW_STATE_REGISTRATION}?id=${selectedGovernance?.id}`
        );
      } else if (user?.type === 'CUSTOMER') {
        router.prefetch(`${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_CNAES}?id=${selectedGovernance?.id}`);

        router.prefetch(
          `${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_MANAGEMENTS}?id=${selectedGovernance?.id}`
        );

        router.prefetch(
          `${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_BRANCHES}?id=${selectedGovernance?.id}`
        );

        router.prefetch(`${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_ADDRESS}?id=${selectedGovernance?.id}`);

        router.prefetch(
          `${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_COMPANY_TYPE}?id=${selectedGovernance?.id}`
        );

        router.prefetch(
          `${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_LEGAL_NAME}?id=${selectedGovernance?.id}`
        );

        router.prefetch(`${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_PURPOSE}?id=${selectedGovernance?.id}`);

        router.prefetch(`${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_LICENSE}?id=${selectedGovernance?.id}`);

        router.prefetch(
          `${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_SHARE_CAPITAL}?id=${selectedGovernance?.id}`
        );

        router.prefetch(
          `${ROUTERS.GOVERNANCE.CUSTOMER_VIEW_STATE_REGISTRATION}?id=${selectedGovernance?.id}`
        );
      }
    }
  }, [user, selectedGovernance]);

  return {
    showPdf,
    governances,
    selectedGovernance,
    isLoading: selectedGovernance?.id === governance.id ? false : isLoading,
    governance:
      selectedGovernance?.id === governance.id
        ? governance
        : isLoading === false
          ? corporateGovernance
          : governance,

    setShowPdf,
    setSelectedGovernance,

    handleSubmit
  };
};
