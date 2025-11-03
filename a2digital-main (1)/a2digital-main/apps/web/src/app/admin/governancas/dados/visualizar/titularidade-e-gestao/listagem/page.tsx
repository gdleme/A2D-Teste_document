import { GovernanceManagements } from './managements';

interface Props {
  readonly searchParams: {
    id: string;
  };
}

export default function ({ searchParams }: Props) {
  return <GovernanceManagements searchParams={searchParams} />;
}
