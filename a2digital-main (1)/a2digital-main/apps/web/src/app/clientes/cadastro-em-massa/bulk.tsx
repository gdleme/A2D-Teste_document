'use client';

import { useBulkCreateCustomer } from '@/app/clientes/cadastro-em-massa/useBulkCreateCustomer';
import { RenderConditional } from '@/components';
import * as Icons from '@/components/Icon/Icons';
import { CustomSpinner } from '@/components/Spinner';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';
import type { User } from '@/schemas';
import { ROUTERS } from '@/schemas/Routes';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import './styles.css';

interface BulkCreateCustomerProps {
  user: User;
  option: string;
}

export function BulkCreateCustomer({ option }: BulkCreateCustomerProps) {
  const router = useRouter();

  const { ref, file, success, isLoading, ...state } = useBulkCreateCustomer();

  return (
    <NewContainerLayout>
      <NewCard>
        <Icons.BackIcon
          style={{ margin: '20px 0 10px 0', cursor: 'pointer' }}
          onClick={() => router.back()}
        />
        <NewTitle>CRIAÇÃO - Gestão de acessos em massa</NewTitle>
        <NewDescription>Cadastramento e gestão de usuários e áreas.</NewDescription>
      </NewCard>

      <RenderConditional conditional={option === 'cliente'}>
        <RenderConditional conditional={!Boolean(file)}>
          <div className="bulk-create-customer-container">
            <div className="bulk-create-customer-header">
              <Link href={ROUTERS.CUSTOMER.CREATE}>Cadastrar usuários</Link>
            </div>

            <div className="bulk-create-customer-upload-container">
              <p>Importe o arquivo *.xml com os usuários a serem cadastrados</p>
              <p>
                A planilha deve conter um usuário por linha, com os seguintes dados separados por
                “;” nome completo; email; área de atuação; administrador ou colaborador; sim ou não
                para autorização de novos pedidos.{' '}
                <span onClick={state.handleDownload}>Planilha de exemplo aqui</span>.
              </p>
              <input
                ref={ref}
                type="file"
                accept=".csv,.xls,.xlsx"
                style={{ display: 'none' }}
                onChange={(event) => state.setFile(event.target.files[0])}
              />
              <button onClick={() => ref.current.click()}>Upload de planilha de usuários</button>
            </div>
          </div>
        </RenderConditional>

        <RenderConditional conditional={Boolean(file && !success.length)}>
          <div className="bulk-create-customer-container">
            <p className="bulk-create-customer-file-name">Arquivo anexado: {file?.name}</p>
            <div className="bulk-create-customer-buttons">
              <button onClick={isLoading ? null : state.handleSubmit}>
                {isLoading ? <CustomSpinner /> : 'Cadastrar usuários'}
              </button>
              <button onClick={() => state.setFile(null)}>Cancelar</button>
            </div>
          </div>
        </RenderConditional>

        <RenderConditional conditional={Boolean(success.length)}>
          <div className="bulk-create-customer-container bulk-create-customer-success">
            <p>
              {success.length} novos usuários cadastrados com <span>sucesso!</span>
            </p>
            <p>Lista dos novos usuários</p>
            <ul>
              {success.map((user, index) => (
                <li key={`${user}-${index}`}>{user}</li>
              ))}
            </ul>

            <Link href={ROUTERS.CUSTOMER.LIST} className="bulk-create-customer-link">
              Voltar para listagem
            </Link>
          </div>
        </RenderConditional>
      </RenderConditional>
    </NewContainerLayout>
  );
}
