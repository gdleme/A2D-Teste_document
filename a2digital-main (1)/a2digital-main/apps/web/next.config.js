/**
 * @type {import('next').NextConfig}
 **/
module.exports = {
  compiler: {
    styledComponents: true
  },
  eslint: {
    ignoreDuringBuilds: true
  },
  rewrites: async () => [
    {
      source: '/relatorios-de-acesso',
      destination: '/access-reports'
    },
    {
      source: '/relatorios-de-acesso/usuarios',
      destination: '/access-reports/users'
    },
    {
      source: '/relatorios-de-acesso/usuarios/:id',
      destination: '/access-reports/users/:id'
    },
    {
      source: '/relatorios-de-acesso/empresas',
      destination: '/access-reports/companies'
    },
    {
      source: '/relatorios-de-acesso/empresas/:id',
      destination: '/access-reports/companies/:id'
    },
    {
      source: '/relatorios-de-acesso/pedidos',
      destination: '/access-reports/orders'
    },
    {
      source: '/relatorios-de-acesso/pedidos/:id',
      destination: '/access-reports/orders/:id'
    },
    {
      source: '/precos',
      destination: '/prices/list'
    },
    {
      source: '/precos/:id',
      destination: '/prices/:id'
    },
    {
      source: '/marketing',
      destination: '/banners/list'
    },
    {
      source: '/marketing/:id',
      destination: '/banners/:id'
    },
    {
      source: '/contanto',
      destination: '/contact'
    }
  ],
  webpack: (config, { isServer }) => {
    config.module.rules.push({
      test: /\.svg$/,
      loader: 'svg-inline-loader'
    });

    if (isServer) {
      config.externals.push('pdfkit');
      config.externals.push('canvas');
      config.externals.push('puppeteer');
      config.externals.push('chartjs-node-canvas');
    }
    return config;
  }
};
