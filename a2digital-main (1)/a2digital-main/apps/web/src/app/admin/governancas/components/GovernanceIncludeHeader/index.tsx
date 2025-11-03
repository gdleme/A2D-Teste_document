import * as Styled from './styles';

import { CloseIcon } from '@/components/Icon/Icons';

interface GovernanceIncludeHeaderProps {
  children: string;
  onClose: () => void;
}
export function GovernanceIncludeHeader({ onClose, children }: GovernanceIncludeHeaderProps) {
  return (
    <Styled.Container>
      <Styled.Title>{children}</Styled.Title>
      <Styled.ButtonClose onClick={onClose}>
        <CloseIcon />
      </Styled.ButtonClose>
    </Styled.Container>
  );
}
