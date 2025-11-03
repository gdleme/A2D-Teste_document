'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { AddressUpdate } from '../fields/AddressUpdate';
import { BranchUpdate } from '../fields/BranchUpdate';
import { CnaeUpdate } from '../fields/CnaeUpdate';
import { CompanyTypeAndNireUpdate } from '../fields/CompanyTypeAndNireUpdate';
import { LegalNameUpdate } from '../fields/LegalNameUpdate';
import { LicenseUpdate } from '../fields/LicenseUpdate';
import { ManagementUpdate } from '../fields/ManagementUpdate';
import { PurposeUpdate } from '../fields/PurposeUpdate';
import { ShareCapitalUpdate } from '../fields/ShareCapitalUpdate';
import { StateRegistrationUpdate } from '../fields/StateRegistrationUpdate';
import * as Styled from './styles';

import { governanceIncludeOptions } from '@/app/admin/governancas/components/GovernanceIncludeMenu';
import { GovernanceTextField } from '@/app/admin/governancas/components/GovernanceInputField';
import { BackIcon } from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';
import type { Governance } from '@/schemas/Governance';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

export function GovernanceHistoryUpdate({
  governance,
  option: optionParams
}: { governance: Governance; option: string }) {
  const router = useRouter();

  const [option, setOption] = useState<{ id: string; title?: string }>(
    () => governanceIncludeOptions.find((item) => optionParams === item.id) ?? null
  );

  const components = {
    'legal-name': <LegalNameUpdate governanceId={governance.id} cnpj={governance.cnpj} />,
    'share-capital': <ShareCapitalUpdate governanceId={governance.id} cnpj={governance.cnpj} />,
    address: <AddressUpdate governanceId={governance.id} cnpj={governance.cnpj} />,
    'company-type': (
      <CompanyTypeAndNireUpdate governanceId={governance.id} cnpj={governance.cnpj} />
    ),
    nire: <CompanyTypeAndNireUpdate governanceId={governance.id} cnpj={governance.cnpj} />,
    'state-registration': (
      <StateRegistrationUpdate governanceId={governance.id} cnpj={governance.cnpj} />
    ),
    'social-object': <PurposeUpdate governanceId={governance.id} cnpj={governance.cnpj} />,
    cnaes: <CnaeUpdate governanceId={governance.id} cnpj={governance.cnpj} />,
    'ownership-and-management': (
      <ManagementUpdate governanceId={governance.id} cnpj={governance.cnpj} />
    ),
    branches: <BranchUpdate governanceId={governance.id} cnpj={governance.cnpj} />,
    licenses: <LicenseUpdate governanceId={governance.id} cnpj={governance.cnpj} />
  };

  return (
    <NewContainerLayout>
      <NewCard>
        <BackIcon
          style={{ margin: '20px 0 10px 0', cursor: 'pointer' }}
          onClick={() => router.back()}
        />
        <NewTitle>Edição de dados em GOVERNANÇA SOCIETÁRIA</NewTitle>
        <NewDescription>
          Escolha o registro a ser editado. Alterações não podem ser canceladas.
        </NewDescription>
      </NewCard>

      <NewCard style={{ padding: 20, display: 'flex', flexWrap: 'wrap', gap: 20 }}>
        <Styled.ContainerCard>
          <GovernanceTextField
            height={40}
            disabled={true}
            label="Nome do Cliente"
            value={governance.legal_name}
            containerStyles={{ flex: 1.5 }}
            containerClassName="governance-text-field"
          />
          <GovernanceTextField
            height={40}
            disabled={true}
            label="CNPJ Governança"
            containerStyles={{ flex: 1 }}
            value={cnpjFormatter(governance.cnpj)}
            containerClassName="governance-text-field"
          />
          <Styled.Button onClick={() => router.back()}>Voltar</Styled.Button>

          <Styled.ContainerMenu className="governance-include-menu">
            <Autocomplete
              value={option}
              options={governanceIncludeOptions}
              onChange={(value) => setOption(value)}
              placeholder="Escolha o tipo de dado a ser editado"
            />
          </Styled.ContainerMenu>
        </Styled.ContainerCard>
      </NewCard>
      {components[option?.id]}
    </NewContainerLayout>
  );
}
