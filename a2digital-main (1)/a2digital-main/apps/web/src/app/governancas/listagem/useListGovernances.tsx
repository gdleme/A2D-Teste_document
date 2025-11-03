'use client';

import moment from 'moment';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { ViewIcon } from '@/components/Icon/Icons';
import { Status } from '@/components/Status';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { useCities, useCountries, useStates } from '@/hooks/useAddress';
import { useGovernances } from '@/hooks/useGovernances';
import type { ListGovernance } from '@/schemas/Governance';
import { ROUTERS } from '@/schemas/Routes';
import { cnpjFormatter } from '@/utils/cnpjFormatter';
import { downloadCSV } from '@/utils/exportTable';

interface Select {
  id: string;
  title?: string;
  name?: string;
}
export const useListGovernances = () => {
  const router = useRouter();
  const [uf, setUF] = useState<Select>(null);
  const [selected, setSelected] = useState([]);
  const [city, setCity] = useState<Select>(null);
  const [cnpj, setCnpj] = useState<Select>(null);

  const { data: cities = [] } = useCities();
  const { data: countries = [] } = useCountries();
  const { governances = [], isFetching } = useGovernances({});
  const [governanceParent, setGovernanceParent] = useState<Select>(null);
  const { data: states = [] } = useStates(countries.find((item) => item['name'] === 'BRASIL')?.id);

  async function handleExportTable() {
    const data = governances
      .filter((item) => (selected.length ? selected.includes(item.id) : true))
      .map((item) => ({
        id: item['id'],
        CNPJ: cnpjFormatter(item['cnpj']),
        Status: item.status,
        'Razão Social': item['legal_name'],
        Endereço: item['address'],
        Cidade: item['city']['name'],
        UF: item['state']['name'],
        'CNPJ da Matriz': cnpjFormatter(
          item['governance_parent'] ? item['governance_parent']['cnpj'] : item['cnpj']
        ),
        IE: data['state_registration'] ? data['state_registration']['status'] : '#'
      }));

    await downloadCSV(data, 'Governança_Societária_' + moment(new Date()).format('YYYY-MM-DD'));
  }

  const statusVariant = {
    Ativa: 'primary',
    Inapta: 'disabled',
    Suspensa: 'off',
    Baixada: 'secondary',
    Nula: 'null',
    'Ativa Não Regular': 'primary'
  };

  const statusStateRegistration = { Ativo: 'primary', Inativo: 'disabled', Baixado: 'secondary' };

  const columns: ResponsiveTableColumnsProps<ListGovernance>[] = [
    {
      key: 'cnpj',
      label: 'CNPJ',
      sortable: true,
      filter: true,
      cell: (data) => cnpjFormatter(data['cnpj'])
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      filter: true,
      styles: { textAlign: 'center' },
      renderCell: ({ status }) => (
        <div style={{ width: 120 }}>
          {/* biome-ignore lint/correctness/noChildrenProp: <explanation> */}
          <Status variant={statusVariant[status]} children={status} />
        </div>
      )
    },
    {
      key: 'legal_name',
      label: 'Razão Social',
      sortable: true,
      filter: true,
      cell: (data) =>
        data['legal_name'].length > 35
          ? data['legal_name'].slice(0, 35) + '...'
          : data['legal_name']
    },
    {
      key: 'city.name',
      label: 'Cidade',
      sortable: true,
      filter: true,
      cell: (data) => data['city']['name']
    },
    {
      key: 'state.name',
      label: 'UF',
      sortable: true,
      filter: true,
      cell: (data) => data['state']['name']
    },
    {
      key: 'governance_parent.cnpj',
      label: 'CNPJ da Matriz',
      sortable: true,
      filter: true,
      cell: (data) =>
        data['governance_parent'] ? cnpjFormatter(data['governance_parent']['cnpj']) : '#'
    },
    {
      key: 'if',
      label: 'IE',
      sortable: true,
      filter: true,
      styles: { textAlign: 'center' },
      renderCell: (data) =>
        data['state_registration'] ? (
          <div style={{ width: 120 }}>
            <Status
              // biome-ignore lint/correctness/noChildrenProp: <explanation>
              children={data['state_registration']['status']}
              variant={statusStateRegistration[data['state_registration']['status']]}
            />
          </div>
        ) : (
          <>#</>
        )
    },
    {
      key: 'municipal_registration.status',
      label: 'IM',
      sortable: true,
      filter: true,
      styles: { textAlign: 'center' },
      renderCell: (data) =>
        data['municipal_registration'] ? (
          <div style={{ width: 120 }}>
            {/* biome-ignore lint/correctness/noChildrenProp: <explanation> */}
            <Status children={data['municipal_registration']['status']} variant={'primary'} />
          </div>
        ) : (
          <>#</>
        )
    },
    {
      key: 'actions',
      label: 'Ações',
      actions: [
        {
          key: 'view',
          label: 'Ver',
          icon: () => <ViewIcon />,
          action: (data) => router.push(`${ROUTERS.GOVERNANCE.CUSTOMER_VIEW}/${data.id}`)
        }
      ]
    }
  ];

  const governanceParents: { id: string; title: string }[] = [];

  for (const governance of governances) {
    if (
      !governanceParents.some(
        (item) =>
          item.title.replace(/\D/g, '') === governance.governance_parent?.cnpj.replace(/\D/g, '')
      )
    ) {
      if (governance.governance_parent?.cnpj) {
        governanceParents.push({
          id: governance.id,
          title: cnpjFormatter(governance.governance_parent.cnpj)
        });
      }
    }
  }

  function handleChangeCNPJ(value: Select) {
    setCnpj(value);
  }

  function handleChangeCity(value: Select) {
    setCity(value);
  }

  function handleChangeState(value: Select) {
    setUF(value);
  }

  function handleChangeGovernanceParent(value: Select) {
    setGovernanceParent(value);
  }

  const filteredGovernances = governances.filter((governance) => {
    const matchesCnpj = cnpj
      ? governance.cnpj.replace(/\D/g, '') === cnpj.title.replace(/\D/g, '')
      : true;
    const matchesCity = city ? governance.city?.name === city.name : true;
    const matchesUF = uf ? governance.state?.name === uf.name : true;
    const matchesGovernanceParent = governanceParent
      ? governance.governance_parent?.cnpj.replace(/\D/g, '') ===
        governanceParent.title.replace(/\D/g, '')
      : true;

    return matchesCnpj && matchesCity && matchesUF && matchesGovernanceParent;
  });

  return {
    uf,
    cnpj,
    city,
    states,
    columns,
    governanceParent,
    isLoading: isFetching,

    setSelected,
    handleChangeCity,
    handleChangeCNPJ,
    handleChangeState,
    handleExportTable,
    governanceParents,
    handleChangeGovernanceParent,
    governances: filteredGovernances,
    cities: cities.filter((item) => item.state.id === uf?.id),
    cnpjs: governances.map((item) => ({ id: item.id, title: cnpjFormatter(item.cnpj) }))
  };
};
