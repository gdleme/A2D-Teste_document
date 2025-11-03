import { deleteCookie, getCookie } from 'cookies-next';
import { jwtDecode } from 'jwt-decode';
import { usePathname, useRouter } from 'next/navigation';
import type React from 'react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

import * as Icons from '@/components/Icon/Icons';
import { useUser, useUserReports } from '@/hooks/useUser';
import { ROUTERS } from '@/schemas/Routes';
import { logout } from '@/services';

interface JWTPayload {
  sub: string;
  exp: number;
  email: string;
  role: 'ADMIN';
  type: 'A2' | 'CUSTOMER';
  isAuthenticated: boolean;
}

export const useSidebar = () => {
  const router = useRouter();
  const pathName = usePathname();
  const ref = useRef<HTMLDivElement>();
  const [search, setSearch] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [isInputVisible, setIsInputVisible] = useState(false);
  const [showMenuMobile, setShowMenuMobile] = useState(false);
  const { user } = useUser();
  const [showSubMenuItem, setShowSubMenuItem] = useState<number>(null);
  const [userType, setUserType] = useState<'CUSTOMER' | 'A2'>('CUSTOMER');
  const [showSearchInputMobile, setShowSearchInputMobile] = useState(false);
  const [role, setRole] = useState<'ADMIN' | 'CUSTOMER' | 'OWNER' | 'VISITOR'>('CUSTOMER');

  function handleOpenMenuMobile() {
    setShowMenu(!showMenu);

    setShowMenuMobile(!showMenuMobile);
  }

  function handleCloseMenu() {
    if (showMenuMobile) {
      setShowMenu(false);

      setShowMenuMobile(false);
    } else {
      setShowMenu(false);
    }

    setShowSubMenuItem(null);
  }

  function handleSubmitSearch() {
    if (!showSearchInputMobile) {
      setShowSearchInputMobile(true);
    }
  }

  const adminMenu = [
    {
      id: ROUTERS.HOME_ROUTERS.ADMIN,
      label: 'Dashboard',
      icon: () => <Icons.DashboardIcon />,
      subMenuItems: []
    },
    {
      id: ROUTERS.ORDER.ADMIN_LIST,
      label: 'Pedidos',
      icon: () => <Icons.OrderIcon />,
      subMenuItems: []
    },
    {
      id: ROUTERS.GOVERNANCE.LIST + ROUTERS.LICENSES.LIST,
      label: 'Governança',
      icon: () => <Icons.RatingIcon />,
      subMenuItems: [
        {
          id: ROUTERS.GOVERNANCE.LIST,
          label: 'Governança'
        },
        {
          id: ROUTERS.LICENSES.LIST,
          label: 'Licenças e Alvarás'
        },
        {
          id: ROUTERS.GOVERNANCE.ADMIN_LIST_STATE_REGISTRATION,
          label: 'Inscrições Estaduais'
        }
      ]
    },
    {
      id: ROUTERS.LIST_PRICE,
      label: 'Lista de preço',
      icon: () => <Icons.PriceIcon />,
      subMenuItems: []
    },
    {
      id: ROUTERS.LIST_BANNER,
      label: 'Marketing',
      icon: () => <Icons.MarketingIcon />,
      subMenuItems: []
    },
    {
      id: ROUTERS.A2_LIST_USERS,
      label: 'Usuários',
      icon: () => <Icons.UsersIcon />,
      subMenuItems: [
        {
          id: `${ROUTERS.CUSTOMER.ADMIN_LIST}?option=empresas`,
          label: 'Empresas'
        },
        {
          id: `${ROUTERS.CUSTOMER.ADMIN_LIST}?option=clientes`,
          label: 'Usuários'
        },
        {
          id: ROUTERS.ACCESS_REPORT.ACCESS_REPORTS,
          label: 'Relatórios de acesso'
        }
      ]
    }
  ];

  const { reports = [] } = useUserReports({ enabled: role === 'VISITOR' });

  const customerMenu = [
    {
      id: ROUTERS.HOME_ROUTERS.CUSTOMER,
      label: 'Dashboard',
      icon: () => <Icons.DashboardIcon />,
      subMenuItems: []
    },
    {
      id: ROUTERS.ORDER.CUSTOMER_LIST + '/pedidos/relatorios' + ROUTERS.ORDER.CUSTOMER_VIEW,
      label: 'Pedidos',
      icon: () => <Icons.OrderIcon />,
      subMenuItems: [
        {
          id: ROUTERS.ORDER.CUSTOMER_LIST,
          label: 'Pedidos'
        },
        {
          id: '/pedidos/relatorios',
          label: 'Lista de exportação'
        }
      ]
    },
    {
      label: 'Governança',
      icon: () => <Icons.RatingIcon />,
      id: ROUTERS.GOVERNANCE.CUSTOMER_LIST,
      subMenuItems: []
    },
    {
      label: 'Licenças e Alvarás',
      icon: () => <Icons.LicenseIcon />,
      id: ROUTERS.GOVERNANCE.CUSTOMER_LICENSE_LIST,
      subMenuItems: []
    },
    {
      label: 'Usuários',
      icon: () => <Icons.UsersIcon />,
      id: ROUTERS.CUSTOMER.LIST,
      subMenuItems: []
    }
  ];

  const ownerGovernanceMenu = user?.hasGovernances
    ? [
        {
          id: ROUTERS.GOVERNANCE.CUSTOMER_LIST,
          label: 'Governança',
          icon: () => <Icons.RatingIcon />,
          subMenuItems: []
        }
      ]
    : [];

  const ownerSubMenuOrders = user?.hasProjects
    ? [
        {
          id: ROUTERS.ORDER.CUSTOMER_LIST,
          label: 'Pedidos',
          icon: () => <Icons.OrderIcon />,
          subMenuItems: [
            {
              id: ROUTERS.ORDER.CUSTOMER_LIST,
              label: 'Pedidos'
            },
            {
              id: ROUTERS.ORDER.CUSTOMER_LIST_REPORT,
              label: 'Lista de exportação'
            }
          ]
        }
      ]
    : [];

  const ownerMenu = [
    {
      id: ROUTERS.HOME_ROUTERS.CUSTOMER,
      label: 'Dashboard',
      icon: () => <Icons.DashboardIcon />,
      subMenuItems: []
    },
    ...ownerGovernanceMenu,
    ...ownerSubMenuOrders
  ];

  const visitorSubMenuOrders =
    reports.length > 0
      ? [
          {
            id: ROUTERS.ORDER.CUSTOMER_LIST,
            label: 'Pedidos'
          },
          {
            id: ROUTERS.ORDER.CUSTOMER_LIST_REPORT,
            label: 'Lista de exportação'
          }
        ]
      : [];

  const visitorOrdersMenu = user?.hasProjects
    ? [
        {
          label: 'Pedidos',
          id: ROUTERS.ORDER.CUSTOMER_LIST,
          icon: () => <Icons.OrderIcon />,
          subMenuItems: visitorSubMenuOrders
        }
      ]
    : [];

  const visitorMenu = [...visitorOrdersMenu, ...ownerGovernanceMenu];

  function handleToggleMenu() {
    setShowMenu(true);

    setShowSubMenuItem(null);
  }

  const handleClickOutside = useCallback((event) => {
    if (ref.current && !ref.current.contains(event.target)) {
      setShowMenu(false);

      setShowMenuMobile(false);

      setShowSubMenuItem(null);

      setIsInputVisible(false);

      setShowSearchInputMobile(false);
    }
  }, []);

  useLayoutEffect(() => {
    function isTokenDecode() {
      const token = getCookie('@A2_TOKEN');

      if (token) {
        const decoded = jwtDecode<JWTPayload>(token);

        setRole(decoded.role);
        setUserType(decoded.type);
        if (decoded.type === 'A2') {
          router.prefetch(ROUTERS.ORDER.ADMIN_LIST);
          router.prefetch(ROUTERS.GOVERNANCE.LIST);
          router.prefetch(ROUTERS.CUSTOMER.ADMIN_LIST);
        }

        if (decoded.type === 'CUSTOMER') {
          router.prefetch(ROUTERS.CUSTOMER.LIST);
          router.prefetch(ROUTERS.ORDER.CUSTOMER_LIST);
          router.prefetch(ROUTERS.GOVERNANCE.CUSTOMER_LIST);
        }
      }
    }

    isTokenDecode();
  }, []);

  useEffect(() => {
    if (showMenu || showSubMenuItem || showSearchInputMobile || isInputVisible) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showMenu, showSubMenuItem, showSearchInputMobile, isInputVisible, handleClickOutside]);

  function handleSearch(event: React.KeyboardEvent<HTMLInputElement>) {
    event.preventDefault();

    router.push(`${ROUTERS.SEARCH}/?title=${search}`);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      handleSearch(event);
    }
  }
  const [isLoadingLogout, setIsLoadingLogout] = useState(false);

  const handleLogout = () => {
    setIsLoadingLogout(false);

    const token = getCookie('@A2_TOKEN');

    logout(token)
      .then(() => {
        deleteCookie('@A2_TOKEN');

        deleteCookie('@A2_REFRESH_TOKEN');
      })
      .finally(() => setIsLoadingLogout(false));
  };

  function hasActive(path: string) {
    const wordsToRemove = ['admin', 'cadastro', 'editar', 'listagem', 'a2'];

    const pathArray = path
      .split('/')
      .filter((segment) => segment !== '' && !wordsToRemove.includes(segment));
    const pathNameArray = pathName
      .split('/')
      .filter((segment) => segment !== '' && !wordsToRemove.includes(segment));

    return pathArray.some((segment) => pathNameArray.includes(segment));
  }

  return {
    ref,
    user,
    search,
    showMenu,
    showMenuMobile,
    isInputVisible,
    showSubMenuItem,
    disabled: !user,
    showSearchInputMobile,

    setSearch,
    setShowMenu,
    setIsInputVisible,
    setShowSubMenuItem,

    hasActive,
    handleKeyDown,
    handleCloseMenu,
    handleToggleMenu,
    handleSubmitSearch,
    handleOpenMenuMobile,
    handleLogout: isLoadingLogout ? null : handleLogout,
    menus:
      userType === 'A2'
        ? adminMenu
        : role === 'ADMIN'
          ? customerMenu
          : role === 'OWNER'
            ? ownerMenu
            : visitorMenu
  };
};
