'use client';

import { useRouter } from 'next/navigation';
import React, { useRef, useState } from 'react';

import * as Styled from './styles';

import { Icon, RenderConditional } from '@/components';
import { CustomSpinner } from '@/components/Spinner';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';
import { useCreateBulkGovernance } from '@/hooks/useGovernances';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

export default function () {
  const router = useRouter();
  const ref = useRef<HTMLInputElement>();
  const [file, setFile] = useState<File>();
  const [data, setData] = useState<{
    success: number;
    errors: { cnpj: number; error: string }[];
  } | null>(null);
  const createBulkGovernance = useCreateBulkGovernance();

  function handleSubmit() {
    createBulkGovernance.mutate(file, {
      onSuccess: setData
    });
  }

  return (
    <NewContainerLayout>
      <RenderConditional conditional={!data}>
        <NewCard style={{ padding: '20px 10px' }}>
          <NewTitle styles={{ marginLeft: 10 }}>CRIAÇÃO - GOVERNANÇA SOCIETÁRIA EM MASSA</NewTitle>
          <NewDescription styles={{ marginLeft: 20 }}>
            Inclua uma planilha com as colunas"ClienteNetOffice" e "CNPJ".
          </NewDescription>
          <Styled.DownloadButton href="/planilhas/cadastro-de-governanca.xlsx">
            Download da planilha de exemplo aqui.
          </Styled.DownloadButton>
          <Styled.ContainerFile>
            <Styled.Button onClick={() => ref.current?.click()}>Upload de planilha</Styled.Button>
            <Styled.InputFile
              ref={ref}
              type="file"
              accept=".xls,.xlsx"
              onChange={(e) => setFile(e.target.files[0])}
            />
            <RenderConditional conditional={Boolean(file)}>
              <Styled.FileName>
                {file?.name} <Icon name="checked" color="--green" width={28} height={28} />
              </Styled.FileName>
            </RenderConditional>
          </Styled.ContainerFile>

          <Styled.ButtonGroup>
            <Styled.ButtonCreate type="button" $variant="secondary" onClick={() => router.back()}>
              Cancelar
            </Styled.ButtonCreate>
            <Styled.ButtonCreate
              type="submit"
              disabled={!file}
              $variant="primary"
              style={{ minWidth: 100 }}
              onClick={handleSubmit}
            >
              {createBulkGovernance.isLoading ? <CustomSpinner /> : 'Confirmar'}
            </Styled.ButtonCreate>
          </Styled.ButtonGroup>
        </NewCard>
      </RenderConditional>

      <RenderConditional conditional={Boolean(data)}>
        <NewCard style={{ padding: '20px 10px' }}>
          <NewTitle styles={{ marginLeft: 10 }}>CRIAÇÃO - GOVERNANÇA SOCIETÁRIA EM MASSA</NewTitle>

          <Styled.ContainerDescriptions>
            <NewDescription styles={{ color: 'black' }}>
              {data?.success} Governanças Criadas.
            </NewDescription>
            <div>
              <NewDescription styles={{ color: 'black' }}>
                {data?.errors?.length} Governanças com Falha no Cadastro.
              </NewDescription>
              <ul>
                {data?.errors.map((governance, index) => (
                  <li key={index}>{cnpjFormatter(governance?.cnpj?.toString())}</li>
                ))}
              </ul>
            </div>
          </Styled.ContainerDescriptions>

          <Styled.ButtonGroup>
            <Styled.ButtonCreate
              type="button"
              $variant="secondary"
              style={{ marginTop: 50 }}
              onClick={() => router.back()}
            >
              Voltar
            </Styled.ButtonCreate>

            <Styled.ButtonCreate
              type="button"
              $variant="secondary"
              style={{ marginTop: 50 }}
              onClick={() => {
                setData(null);

                setFile(null);
              }}
            >
              Cancelar
            </Styled.ButtonCreate>
          </Styled.ButtonGroup>
        </NewCard>
      </RenderConditional>
    </NewContainerLayout>
  );
}
