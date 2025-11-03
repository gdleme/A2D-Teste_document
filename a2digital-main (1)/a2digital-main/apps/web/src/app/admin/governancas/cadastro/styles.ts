import styled, { css } from 'styled-components';

export const Label = styled.p`
  color: #101828;

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 14px;

  margin-bottom: 10px;
`;

export const TextInput = styled.input`
  color: #667085;

  width: calc(100% - 40px);

  @media (min-width: 961px) {
    width: 350px;
  }

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;

  padding: 10px 20px;
  border-radius: 8px;
  background: #fff;
  border: 2px solid #d0d5dd;

  &:focus {
    outline: none;
    background: #fff;
    border: 2px solid var(--primary);
  }

  &:hover {
    outline: none;
    background: #fff;
    border: 2px solid var(--primary);
  }

  &::placeholder {
    color: #aaaaaa;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
`;

export const Button = styled.button<{ $variant: 'primary' | 'secondary' }>`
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

export const Profile = styled.p`
  color: #000;
  font-family: var(--font-roboto);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 36px; /* 225% */

  span {
    color: #037847;
  }

  margin-right: 40px;
`;

export const ProfileBackButton = styled.button`
  display: flex;
  padding: 10px 16px;
  justify-content: center;
  align-items: center;
  gap: 8px;

  border-radius: 8px;
  border: 1px solid #d0d5dd;
  background: #fff;
  cursor: pointer;

  &:hover {
    opacity: 0.7;
  }

  @media (max-width: 600px) {
    width: 100%;
    margin-top: 10px;
  }
`;

export const ProfileView = styled.button`
  display: flex;
  height: 40px;
  padding: 10px 24px;
  justify-content: center;
  align-items: center;
  gap: 8px;

  border-radius: 8px;
  border: 1px solid #f08019;

  box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
  background: transparent;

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

  @media (max-width: 600px) {
    width: 100%;

    margin-top: 10px;
  }
`;

export const ContainerSelectInclude = styled.div`
  width: 250px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const ErrorMessage = styled.p`
  color: #b01212;
  font-family: var(--font-roboto);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 36px; /* 225% */
`;

export const Checkbox = styled.div<{ selected: boolean }>`
  width: 20px;
  height: 20px;

  border-radius: 6px;
  border: 1px solid #d0d5dd;
  background: ${(props) => (props.selected ? 'var(--primary)' : '#fff')};

  cursor: pointer;
`;

export const CheckboxText = styled.p`
  color: #101828;

  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 14px;

  user-select: none;
  cursor: pointer;
`;

export const ContainerInputCNPJ = styled.div`
  @media (max-width: 768px) {
    width: 100%;
  }
`;
