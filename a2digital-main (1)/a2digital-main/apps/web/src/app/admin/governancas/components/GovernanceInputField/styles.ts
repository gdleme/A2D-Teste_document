import styled from 'styled-components';

export const Container = styled.div<{ disabled: boolean; $labelColor: string }>`
  position: relative;
  border-radius: 8px;
  background: #fff;
  border: 2px solid #d0d5dd;

  &:hover {
    background: #fff;
    border: ${(props) => (props.disabled ? '2px solid #d0d5dd' : '2px solid var(--primary)')};
  }

  &:focus-within {
    border: 2px solid var(--primary);

    p {
      color: ${(props) => (!props.disabled ? 'var(--primary)' : props.$labelColor)};
    }
  }
`;

export const Label = styled.label<{
  value: boolean;
  $labelColor: string;
}>`
  display: flex;
  align-items: center;
  color: ${(props) => props.$labelColor ?? '#667085'};
  font-family: var(--font-roboto);
  font-size: ${(props) => (props.value ? '12px' : '14px')};
  font-style: normal;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.48px;
  height: 20px;
  position: absolute;
  left: 10px;
  background: white;
  padding: 0 6px;
  transition:
    font-size 0.2s ease,
    top 0.2s ease,
    color 0.2s ease;
`;

export const Input = styled.input`
  width: calc(100% - 40px);
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  margin: 0 20px;
  font-weight: 400;
  line-height: 20px;
  background: white;
  border: none;
  outline: none;

  &::placeholder {
    color: #aaaaaa;
  }
`;

export const HistoryIcon = styled.div`
  position: absolute;
  right: 20px;
  background: white;
  cursor: pointer;
  top: 30%;
`;

export const Textarea = styled.textarea`
  width: calc(100% - 40px);
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  margin: 0 20px;
  font-weight: 400;
  line-height: 20px;
  background: white;
  border: none;
  outline: none;
  &::placeholder {
    color: #aaaaaa;
  }
`;
