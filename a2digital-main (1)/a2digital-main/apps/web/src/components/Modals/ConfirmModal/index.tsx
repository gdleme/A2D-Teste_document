import * as Styled from './styles';

import { RenderConditional } from '@/components/RenderConditional';
import { CustomSpinner } from '@/components/Spinner';

interface ConfirmModalProps {
  open: boolean;
  value?: string;
  onClose: () => void;
  isLoading: boolean;
  onSubmit: () => void;
  description?: string;
  type?: 'branches' | 'governance' | 'error' | 'success';
}

export function ConfirmGovernanceModal({
  onClose,
  open,
  value,
  onSubmit,
  isLoading
}: ConfirmModalProps) {
  return (
    <Styled.Container onClose={onClose} open={open}>
      <Styled.ContainerModal>
        <Styled.Close onClick={onClose}>X</Styled.Close>

        <Styled.Title>Confirma a criação de governança ?</Styled.Title>
        <Styled.Description>
          Vamos consultar a Receita Federal e criar a governança para o CNPJ{' '}
        </Styled.Description>

        <Styled.Description>{value}. Serão trazidos os dados disponíveis.</Styled.Description>
        <Styled.ButtonsContainer>
          <Styled.CancelButton onClick={onClose}>CANCELAR</Styled.CancelButton>
          <Styled.ConfirmButton onClick={onSubmit} disabled={isLoading}>
            {isLoading ? <CustomSpinner /> : 'CONFIRMAR'}
          </Styled.ConfirmButton>
        </Styled.ButtonsContainer>
      </Styled.ContainerModal>
    </Styled.Container>
  );
}

export function ConfirmLicenseTypeModal({ onClose, open, onSubmit, isLoading }: ConfirmModalProps) {
  return (
    <Styled.Container onClose={onClose} open={open}>
      <Styled.ContainerModal>
        <Styled.Close onClick={onClose}>X</Styled.Close>

        <Styled.Title>Confirmar Exclusão</Styled.Title>
        <Styled.Description>
          Tem certeza de que deseja excluir este tipo de licença? Esta ação não pode ser desfeita.
        </Styled.Description>
        <Styled.ButtonsContainer>
          <Styled.CancelButton onClick={onClose}>CANCELAR</Styled.CancelButton>
          <Styled.ConfirmButton onClick={onSubmit} disabled={isLoading}>
            {isLoading ? <CustomSpinner /> : 'CONFIRMAR'}
          </Styled.ConfirmButton>
        </Styled.ButtonsContainer>
      </Styled.ContainerModal>
    </Styled.Container>
  );
}

export function ConfirmGovernanceUpdateModal({
  onClose,
  open,
  onSubmit,
  value = 'Confirma a ALTERAÇÃO em governança ?',
  isLoading
}: ConfirmModalProps) {
  return (
    <Styled.Container onClose={onClose} open={open}>
      <Styled.ContainerModal>
        <Styled.Close onClick={onClose}>X</Styled.Close>

        <Styled.Title>{value}</Styled.Title>

        <Styled.ButtonsContainer>
          <Styled.CancelButton onClick={onClose}>CANCELAR</Styled.CancelButton>
          <Styled.ConfirmButton onClick={onSubmit} disabled={isLoading}>
            {isLoading ? <CustomSpinner /> : 'CONFIRMAR'}
          </Styled.ConfirmButton>
        </Styled.ButtonsContainer>
      </Styled.ContainerModal>
    </Styled.Container>
  );
}

export function ConfirmGovernanceIncludeModal({
  onClose,
  open,
  value,
  onSubmit,
  isLoading
}: ConfirmModalProps) {
  return (
    <Styled.Container onClose={onClose} open={open}>
      <Styled.ContainerModal>
        <Styled.Close onClick={onClose}>X</Styled.Close>

        <Styled.Title>Confirma a inclusão dos dados de {value}?</Styled.Title>
        <Styled.Description>
          Lembre-se que após confirmar os dados não podem ser alterados
          <br />
          ou excluídos, apenas editados.
        </Styled.Description>

        <Styled.ButtonsContainer>
          <Styled.CancelButton onClick={onClose}>CANCELAR</Styled.CancelButton>
          <Styled.ConfirmButton onClick={onSubmit} disabled={isLoading}>
            {isLoading ? <CustomSpinner /> : 'CONFIRMAR'}
          </Styled.ConfirmButton>
        </Styled.ButtonsContainer>
      </Styled.ContainerModal>
    </Styled.Container>
  );
}

export function ConfirmGovernanceIncludeBranchModal({
  onClose,
  open,
  value,
  onSubmit,
  isLoading,
  type
}: ConfirmModalProps) {
  return (
    <Styled.Container onClose={onClose} open={open}>
      <Styled.ContainerModal>
        <Styled.Close onClick={onClose}>X</Styled.Close>

        <RenderConditional conditional={type === 'governance' || type === 'error'}>
          <RenderConditional conditional={type !== 'error'}>
            <Styled.Description>
              Filial cadastrada com <span style={{ color: '#037847' }}>sucesso!</span>
            </Styled.Description>
          </RenderConditional>

          <RenderConditional conditional={type === 'error'}>
            <Styled.Description>
              <span style={{ color: '#1976d2', fontSize: 17 }}>Aviso: </span>Esta filial já foi
              cadastrada anteriormente.
            </Styled.Description>
          </RenderConditional>

          <Styled.Title>Gostaria de criar o perfil de governança desta filial?</Styled.Title>

          <Styled.Description style={{ lineHeight: '24px' }}>
            <span style={{ color: 'var(--error)' }}>Atenção:</span> Ao confirmar a criação da
            governança para a filial, será realizada uma consulta na Receita Federal, o que pode
            gerar custos associados. Deseja prosseguir com esta ação?
          </Styled.Description>
        </RenderConditional>
        <RenderConditional conditional={type === 'branches'}>
          <Styled.Title>Confirma o cadastro da filial com CNPJ {value}?</Styled.Title>
          <Styled.Description>
            Lembre-se que após confirmar os dados não podem ser alterados
            <br />
            ou excluídos, apenas editados.
          </Styled.Description>
        </RenderConditional>

        <Styled.ButtonsContainer>
          <Styled.CancelButton onClick={onClose}>CANCELAR</Styled.CancelButton>
          <Styled.ConfirmButton onClick={onSubmit} disabled={isLoading}>
            {isLoading ? <CustomSpinner /> : 'CONFIRMAR'}
          </Styled.ConfirmButton>
        </Styled.ButtonsContainer>
      </Styled.ContainerModal>
    </Styled.Container>
  );
}

export function SuccessGovernanceIncludeBranchModal({
  onClose,
  open,
  value,
  description,
  type
}: Partial<ConfirmModalProps>) {
  return (
    <Styled.Container onClose={onClose} open={open}>
      <Styled.ContainerModal>
        <Styled.Close onClick={onClose}>X</Styled.Close>

        <RenderConditional conditional={Boolean(value)}>
          <Styled.Title>
            {value}{' '}
            <RenderConditional conditional={type === 'success'}>
              <span style={{ color: '#037847' }}>sucesso!</span>
            </RenderConditional>
          </Styled.Title>
        </RenderConditional>

        <RenderConditional conditional={!!description}>
          <Styled.Title>
            {description} <span style={{ color: '#037847' }}>sucesso!</span>
          </Styled.Title>
        </RenderConditional>
      </Styled.ContainerModal>
    </Styled.Container>
  );
}
