import styled, { css } from 'styled-components';

export const DownloadButton = styled.a`
  cursor: pointer;
  color: #037847;
  &:hover {
    opacity: 0.7;
  }

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 16px;
  margin-left: 20px;
`;

export const ContainerFile = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 10px;
  margin-left: 20px;
`;

export const Button = styled.button`
  display: flex;
  padding: 10px 16px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  background: white;
  border-radius: 8px;
  border: 1px solid #f08019;
  cursor: pointer;
  &:hover {
    opacity: 0.7;
  }
  box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);

  color: #101828;

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;
`;

export const FileName = styled.p`
  display: flex;
  align-items: center;

  color: #101828;

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;

  margin-top: 22px;
  margin-left: 10px;
`;

export const ButtonCreate = styled.button<{ $variant: 'primary' | 'secondary' }>`
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;

  height: 40px;
  display: flex;
  padding: 10px 16px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 8px;

  cursor: pointer;

  &:hover {
    opacity: 0.7;
  }

  ${(props) =>
    props.$variant === 'primary' &&
    css`
      outline: none;
      border-radius: 8px;
      border: none;
      background: var(--primary);

      color: white;

      box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    `}

  ${(props) =>
    props.$variant === 'primary' &&
    props.disabled &&
    css`
      border-radius: 8px;
      border: 1px solid #f2f4f7;
      background: #f2f4f7;

      color: #6c778b;

      box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    `}

  ${(props) =>
    props.$variant === 'secondary' &&
    css`
      border: 1px solid #d0d5dd;
      background: #fff;

      color: #344054;
    `}
  @media (max-width: 600px) {
    width: 100%;
  }
`;

export const InputFile = styled.input`
  display: none;
`;

export const ContainerDescriptions = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin-left: 20px;

  gap: 200px;
  
  div > ul {
    margin: 5px 0 20px 30px;
    
    li {
      color: black;
      font-family: var(--font-roboto);
      font-size: 14px;
      font-style: normal;
      font-weight: 300;
      line-height: 24px;
    }
  }
`;
