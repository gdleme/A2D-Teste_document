import styled from 'styled-components';

export const ContainerIncludeMenu = styled.div<{ show: boolean }>`
  border-radius: 8px;
  height: 40px;
  display: flex;
  align-items: center;
  border: ${(props) => (props.show ? '2px solid var(--primary)' : '2px solid #d0d5dd')};

  padding: 0 12px;
  position: relative;
  margin-top: 10px;

  width: 270px;

  &:hover {
    border: 2px solid var(--primary);
  }

  @media (max-width: 768px) {
    width: calc(100% - 34px);
  }
`;

export const IncludeMenu = styled.ul<{ show: boolean }>`
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  z-index: 111111111;
  background: white;
  width: 270px;
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  list-style: none;
  padding: 8px 0;
  margin: 0;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

  display: ${({ show }) => (show ? 'flex' : 'none')};
  flex-direction: column;
  user-select: none;

  opacity: ${({ show }) => (show ? '1' : '0')};
  transform: ${({ show }) => (show ? 'scale(1)' : 'scale(0.95)')};
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const ToggleMenu = styled.button`
  background: none;
  border: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;

  color: #334155;
  font-family: var(--font-roboto);
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  cursor: pointer;
`;

export const IncludeItem = styled.li<{ selected: boolean }>`
  color: #334155;
  padding: 8px 12px;
  cursor: pointer;
  font-family: var(--font-roboto);
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  padding-left: 40px;
  background: ${(props) => (props.selected ? '#f1f5f9' : 'transparent')};
  &:hover {
    color: #334155;
    opacity: 0.5;
  }
  position: relative;
  svg {
    position: absolute;
    left: 15px;
    top: 10px;
  }
`;

export const ButtonForm = styled.button`
  color: #eb6209;

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;

  background: transparent;
  border: none;
  outline: none;
  margin-top: 10px;
  cursor: pointer;
  &:hover {
    opacity: 0.7;
  }
`;
