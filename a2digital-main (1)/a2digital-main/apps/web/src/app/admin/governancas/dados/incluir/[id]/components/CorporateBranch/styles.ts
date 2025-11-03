import styled from 'styled-components';

export const ContainerButton = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const Button = styled.button`
  display: flex;
  padding: 10px 24px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  background: transparent;
  border-radius: 8px;
  border: 1px solid #f08019;

  color: #f08019;
  text-align: center;
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: 0.1px;
  cursor: pointer;

  &:hover {
    opacity: 0.7;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const ButtonDownload = styled.a`
  display: flex;
  padding: 10px 24px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  background: transparent;
  border-radius: 8px;
  border: 1px solid #f08019;

  color: #f08019;
  text-align: center;
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: 0.1px;
  cursor: pointer;

  &:hover {
    opacity: 0.7;
  }
  @media (max-width: 768px) {
    width: 100%;
  }

  svg path {
    fill: var(--primary);
  }

  svg {
    margin-top: -2px;
  }
`;

export const Message = styled.p`
  color: #000;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 36px;
  span {
    color: #037847;
  }
  margin-bottom: 20px;
`;

export const SuccessMessage = styled.p`
  color: #000;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 36px;

  margin-top: 20px;
  margin-left: 5px;
  span {
    color: #037847;
  }
`;
