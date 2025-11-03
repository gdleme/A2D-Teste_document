import { Card as card, Container as container } from '@mui/material';
import styled, { css } from 'styled-components';

export const Container = styled(container)`
  width: 100%;
  min-height: 100vh;
  overflow-x: hidden !important;

  &.MuiContainer-root {
    padding: 20px 20px 20px 100px;

    @media (min-width: 1537px) {
      padding: 20px;
    }

    @media (max-width: 600px) {
      padding: 20px;
      padding-top: 80px;
    }
  }
`;

export const Content = styled.div`
  width: 100%;
  height: 100%;

  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Card = styled(card)<{ pl?: string }>`
  padding: 10px;
  padding-left: ${(props) => props.pl ?? undefined};

  .container-select-input {
    @media (min-width: 961px) {
      width: 400px;
    }
    @media (max-width: 960px) {
      width: 100%;
    }
  }
`;

export const Title = styled.p`
  color: #667085;
  font-family: var(--font-roboto);
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
`;

export const Description = styled.p`
  color: #667085;
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 300;
  line-height: 24px;
`;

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

export const Select = styled.div`
  display: flex;
  gap: 20px;

  flex-wrap: wrap;
`;

export const SelectItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 8px;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
  }

  &:focus {
    outline: 2px solid var(--primary);
  }
`;

export const SelectItemCheckbox = styled.div<{ $selected: boolean }>`
  width: 20px;
  height: 20px;

  display: flex;

  align-items: center;
  justify-content: center;

  border-radius: 6px;
  border: 2px solid ${(props) => (props.$selected ? 'transparent' : '#D0D5DD')};
  background: #f7faff;

  cursor: pointer;
`;

export const Checked = styled.p`
  width: 20px;
  height: 20px;

  background-color: #f08019;

  border-radius: 6px;
`;

export const SelectItemTitle = styled.div`
  color: #000;
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 14px;
  user-select: none;
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 20px;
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

  ::hover {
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
`;
