import { GovernanceManagements } from '@/app/admin/governancas/dados/visualizar/titularidade-e-gestao/listagem/managements';

interface Props {
  readonly searchParams: {
    id: string;
  };
}

export default function ({ searchParams }: Props) {
  return <GovernanceManagements searchParams={searchParams} />;
}
