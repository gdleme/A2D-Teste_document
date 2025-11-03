import styled from 'styled-components';

export const Message = styled.p`
  color: #000;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  span {
    color: #037847;
  },
`;

export const ContainerSelector = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  user-select: none;
`;

export const Checkbox = styled.div<{ selected: boolean }>`
  width: 20px;
  height: 20px;

  border-radius: 6px;
  border: 1px solid #d0d5dd;
  background: ${(props) => (props.selected ? '#F08019' : '#FFFFFF')};
`;

export const CheckboxLabel = styled.p`
  color: #101828;

  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 14px;
`;

export const ContainerButton = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  @media (max-width: 768px) {
    width: 100%;
  }
`;
