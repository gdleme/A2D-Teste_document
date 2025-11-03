export const ROUTERS = {
  HOME: '/',

  AUTH_LOGIN: '/auth/login',
  AUTH_AUTHENTICATE: '/auth/authenticate',

  SEARCH: '/search',

  HOME_ROUTERS: {
    ADMIN: '/admin/dashboard',
    CUSTOMER: '/dashboard'
  },

  ORDER: {
    CUSTOMER_LIST: '/pedidos/listagem',
    CUSTOMER_LIST_REPORT: '/pedidos/relatorios',
    ADMIN_LIST: '/admin/pedidos/listagem',
    CUSTOMER_VIEW: '/pedidos/visualizar',
    ADMIN_VIEW: '/admin/pedidos/visualizar'
  },
  CUSTOMER_LIST_GOVERNANCE_LICENSE: '/governancas/cliente/licencas',

  CUSTOMER_LIST_USERS: '/cliente/acessos',

  LIST_USER: '/a2/acessos',
  A2_LIST_USERS: '/a2/acessos',
  A2_REGISTER_USER: '/a2/acessos/criacao-de-usuario',
  A2_UPDATE_USER: '/a2/acessos/edicao-de-usuario?id',

  LIST_PRICE: '/precos',
  REGISTER_PRICE: '/prices/create',

  LIST_BANNER: '/marketing',
  REGISTER_BANNER: '/banners/create',

  LIST_GOVERNANCE: '/corporate/governance',

  CUSTOMER: {
    LIST: '/clientes/listagem',
    ADMIN_LIST: '/admin/clientes/listagem',
    CREATE: '/clientes/cadastro',
    ADMIN_CREATE: '/admin/clientes/cadastro',
    CREATE_DEPARTMENT: '/clientes/cadastro?option=area',
    CREATE_BULK: '/clientes/cadastro-em-massa?option=cliente',
    UPDATE: '/clientes/editar',
    ADMIN_UPDATE: '/admin/clientes/editar',
    UPDATE_DEPARTMENT: '/clientes/editar/area'
  },

  GOVERNANCE: {
    ADMIN_LIST_STATE_REGISTRATION: '/admin/governancas/inscricao-estadual/listagem',
    CREATE: '/admin/governancas/cadastro',
    UPDATE: '/admin/governancas/editar',
    CREATE_BULK: '/admin/governancas/cadastro-em-massa',

    LIST: '/admin/governancas/listagem',
    CUSTOMER_LICENSE_LIST: '/licensas/listagem',

    CUSTOMER_LIST: '/governancas/listagem',

    CUSTOMER_VIEW: '/governancas/visualizar',
    ADMIN_VIEW: '/admin/governancas/visualizar',

    ADMIN_INCLUDE: '/admin/governancas/dados/incluir',
    LICENSES: '/governancas/cliente/licencas',

    ADMIN_VIEW_ADDRESS: '/admin/governancas/dados/visualizar/enderecos/listagem',
    CUSTOMER_VIEW_ADDRESS: '/governancas/dados/visualizar/enderecos/listagem',

    ADMIN_VIEW_LEGAL_NAME: '/admin/governancas/dados/visualizar/razao-social/listagem',
    CUSTOMER_VIEW_LEGAL_NAME: '/governancas/dados/visualizar/razao-social/listagem',

    CUSTOMER_VIEW_SHARE_CAPITAL: '/governancas/dados/visualizar/capital-social/listagem',
    ADMIN_VIEW_SHARE_CAPITAL: '/admin/governancas/dados/visualizar/capital-social/listagem',

    ADMIN_VIEW_COMPANY_TYPE: '/admin/governancas/dados/visualizar/tipo-juridico/listagem',
    CUSTOMER_VIEW_COMPANY_TYPE: '/admin/governancas/dados/visualizar/tipo-juridico/listagem',

    ADMIN_VIEW_PURPOSE: '/admin/governancas/dados/visualizar/objeto-social/listagem',
    CUSTOMER_VIEW_PURPOSE: '/governancas/dados/visualizar/objeto-social/listagem',

    CUSTOMER_VIEW_LICENSE: '/governancas/dados/visualizar/licencas/listagem',
    ADMIN_VIEW_LICENSE: '/admin/governancas/dados/visualizar/licencas/listagem',

    CUSTOMER_VIEW_CNAES: '/governancas/dados/visualizar/cnaes/listagem',
    ADMIN_VIEW_CNAES: '/admin/governancas/dados/visualizar/cnaes/listagem',

    ADMIN_VIEW_MANAGEMENTS: '/admin/governancas/dados/visualizar/titularidade-e-gestao/listagem',
    CUSTOMER_VIEW_MANAGEMENTS: '/governancas/dados/visualizar/titularidade-e-gestao/listagem',

    ADMIN_VIEW_BRANCHES: '/admin/governancas/dados/visualizar/filiais/listagem',
    CUSTOMER_VIEW_BRANCHES: '/governancas/dados/visualizar/filiais/listagem',

    CUSTOMER_VIEW_MUNICIPAL_REGISTRATION:
      '/governancas/dados/visualizar/inscricao-municipal/listagem',
    ADMIN_VIEW_MUNICIPAL_REGISTRATION:
      '/admin/governancas/dados/visualizar/inscricao-municipal/listagem',

    CUSTOMER_VIEW_STATE_REGISTRATION: '/governancas/dados/visualizar/inscricao-estadual/listagem',
    ADMIN_VIEW_STATE_REGISTRATION: '/admin/governancas/dados/visualizar/inscricao-estadual/listagem'
  },
  ACCESS_REPORT: {
    ACCESS_REPORTS: '/admin/relatorios/acesso-geral',
    ACCESS_REPORTS_USERS: '/admin/relatorios/acesso-clientes',
    ACCESS_REPORTS_COMPANIES: '/admin/relatorios/acesso-empresas',
    ACCESS_REPORTS_ORDERS: '/admin/relatorios/acesso-pedidos'
  },
  DASHBOARD: '/',

  LIST_ORDER: '/pedidos',

  CONTACT: '/contact',

  LICENSES: {
    CREATE: '/admin/licencas/cadastro',
    CREATE_BULK_LICENSE: '/admin/licencas/cadastro-em-massa',
    UPDATE: '/admin/licencas/editar',
    LIST: '/admin/licencas/listagem'
  }
};
