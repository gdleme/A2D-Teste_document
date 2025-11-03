'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import { AddressComponent } from './components/AddressComponent';
import { CnaeComponent } from './components/CnaeComponent';
import { CompanyTypeAndNireComponent } from './components/CompanyTypeAndNireComponent';
import { CorporateBranchComponent } from './components/CorporateBranch';
import { LegalNameComponent } from './components/LegalNameComponent';
import { LicensingComponent } from './components/LicensingComponent';
import { ManagementComponent } from './components/ManagementComponent';
import { MunicipalRegistrationComponent } from './components/MunicipalRegistrationComponent';
import { NireComponent } from './components/NireComponent';
import { ShareCapitalComponent } from './components/ShareCapitalComponent';
import { SocialObjectComponent } from './components/SocialObjectComponent';
import * as Styled from './styles';

import {
  GovernanceIncludeMenu,
  governanceIncludeOptions
} from '@/app/admin/governancas/components/GovernanceIncludeMenu';
import { GovernanceTextField } from '@/app/admin/governancas/components/GovernanceInputField';
import { RenderConditional } from '@/components';
import { BackIcon } from '@/components/Icon/Icons';
import { Loading } from '@/components/Loading';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';
import { useGovernanceDetailsById } from '@/hooks/useGovernances';
import type { Governance } from '@/schemas/Governance';
import { ROUTERS } from '@/schemas/Routes';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

export default function Include({ params }: { params: { id: string } }) {
  const router = useRouter();

  const searchParams = useSearchParams();

  const [selected, setSelected] = useState<{ id: string; title: string }[]>([]);
  const [selectedShow, setSelectedShow] = useState<{ id: string; title: string }[]>([]);

  const { data: governance = {} as Governance, isLoading } = useGovernanceDetailsById(params.id);

  function handleClear(value: string) {
    setSelected((prev) => prev.filter((s) => s.id !== value));

    setSelectedShow((prev) => prev.filter((s) => s.id !== value));

    const params = new URLSearchParams(searchParams.toString());
    params.delete('option', value);

    const updatedOptions = selected.filter((s) => s.id !== value);
    params.delete('option');

    updatedOptions.forEach((opt) => params.append('option', opt.id));

    router.push(`?${params.toString()}`, { scroll: false });
  }

  useEffect(() => {
    const optionsQuery = searchParams.getAll('option');

    if (optionsQuery.length) {
      const matchedOptions = governanceIncludeOptions.filter((option) =>
        optionsQuery.includes(option.id)
      );

      if (matchedOptions.length > 0) {
        setSelected(matchedOptions);

        setSelectedShow(matchedOptions);
      }
    }
  }, [governance]);

  return (
    <NewContainerLayout>
      <NewCard>
        <BackIcon
          style={{ margin: '20px 0 10px 0', cursor: 'pointer' }}
          onClick={() => window.history.back()}
        />
        <NewTitle>Inclusão de dados em GOVERNANÇA SOCIETÁRIA</NewTitle>
        <NewDescription>
          Área para incluir dados. Escolha a governança e confira os dados antes de incluir.
        </NewDescription>
      </NewCard>

      <NewCard style={{ overflow: 'initial' }}>
        <Styled.NewCard>
          <GovernanceTextField
            height={40}
            disabled
            label="Nome do Cliente"
            value={governance.legal_name}
            containerStyles={{ flex: 1 }}
            containerClassName="governance-text-field"
          />
          <GovernanceTextField
            height={40}
            disabled
            label="CNPJ Governança"
            containerStyles={{ flex: 0.5 }}
            value={cnpjFormatter(governance.cnpj)}
            containerClassName="governance-text-field"
          />
          <Styled.Button
            onClick={() =>
              (window.location.href = ROUTERS.GOVERNANCE.ADMIN_VIEW + '/' + governance.id)
            }
          >
            Ver governança
          </Styled.Button>
          <Styled.Button onClick={() => router.back()}>Voltar</Styled.Button>

          <Styled.ContainerMenu>
            <GovernanceIncludeMenu
              selected={selected}
              governance={governance}
              setSelected={setSelected}
              className="governance-include-menu"
              handleSubmit={(value) => setSelectedShow(value)}
            />
          </Styled.ContainerMenu>
        </Styled.NewCard>
      </NewCard>

      <RenderConditional conditional={!isLoading}>
        <RenderConditional conditional={selectedShow.some((s) => s.id === 'legal-name')}>
          <LegalNameComponent
            governance={governance}
            handleClear={() => handleClear('legal-name')}
          />
        </RenderConditional>

        <RenderConditional conditional={selectedShow.some((s) => s.id === 'share-capital')}>
          <ShareCapitalComponent
            governance={governance}
            handleClear={() => handleClear('share-capital')}
          />
        </RenderConditional>

        <RenderConditional conditional={selectedShow.some((s) => s.id === 'address')}>
          <AddressComponent governance={governance} handleClear={() => handleClear('address')} />
        </RenderConditional>

        <RenderConditional conditional={selectedShow.some((s) => s.id === 'company-type')}>
          <CompanyTypeAndNireComponent
            governance={governance}
            handleClear={() => handleClear('company-type')}
          />
        </RenderConditional>

        <RenderConditional conditional={selectedShow.some((s) => s.id === 'nire')}>
          <NireComponent governance={governance} handleClear={() => handleClear('nire')} />
        </RenderConditional>

        <RenderConditional conditional={governance.is_active_municipal_registration}>
          <RenderConditional
            conditional={selectedShow.some((s) => s.id === 'municipal-registration')}
          >
            <MunicipalRegistrationComponent
              governance={governance}
              handleClear={() => handleClear('municipal-registration')}
            />
          </RenderConditional>
        </RenderConditional>

        <RenderConditional conditional={selectedShow.some((s) => s.id === 'social-object')}>
          <SocialObjectComponent
            governance={governance}
            handleClear={() => handleClear('social-object')}
          />
        </RenderConditional>

        <RenderConditional conditional={selectedShow.some((s) => s.id === 'cnaes')}>
          <CnaeComponent governance={governance} handleClear={() => handleClear('cnaes')} />
        </RenderConditional>

        <RenderConditional
          conditional={selectedShow.some((s) => s.id === 'ownership-and-management')}
        >
          <ManagementComponent
            governance={governance}
            handleClear={() => handleClear('ownership-and-management')}
          />
        </RenderConditional>

        <RenderConditional conditional={selectedShow.some((s) => s.id === 'branches')}>
          <CorporateBranchComponent
            governance={governance}
            handleClear={() => handleClear('branches')}
          />
        </RenderConditional>

        <RenderConditional conditional={selectedShow.some((s) => s.id === 'licenses')}>
          <LicensingComponent governance={governance} handleClear={() => handleClear('licenses')} />
        </RenderConditional>
      </RenderConditional>

      <RenderConditional conditional={isLoading}>
        <div>
          <Loading styles={{ height: '50vh', background: 'transparent' }} />
        </div>
      </RenderConditional>
    </NewContainerLayout>
  );
}
