import { Stack, Card as card, Container as container } from '@mui/material';
import styled from 'styled-components';

export const Container = styled(container)`
  width: 100%;
  min-height: 100vh;
  overflow-x: hidden !important;
  &.MuiContainer-root {
    padding: 20px 20px 20px 100px;

    @media (min-width: 1537px) {
      padding: 20px;
    }

    @media (max-width: 960px) {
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

export const Card = styled(card)`
  &.MuiPaper-root {
    padding: 16px;
    border-radius: 8px;
    background: var(--white);
    box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  }

  @media (max-width: 600px) {
    #new-select-field {
      width: 100%;
    }
  }
`;

export const Title = styled.h1`
  color: var(--foreground);
  font-family: var(--font-roboto);
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;

  padding-top: 10px;
`;

export const Description = styled.p`
  color: var(--foreground);
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 300;
  line-height: 24px;
`;

export const ContainerTitle = styled.p`
  display: flex;
  padding: 5px 8px;
  align-items: center;
  gap: 10px;
  width: 230px;
  border-radius: 6px;
  background: rgba(240, 128, 25, 0.05);

  color: var(--Dark-Gray, #454545);
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 14px;

  margin-top: 10px;
`;

export const CardHeader = styled(Stack)`
  padding: 0 24px;
  flex-wrap: wrap;

  @media (max-width: 600px) {
    padding: 0;
  }
`;

export const ButtonDateFilter = styled.button`
  width: 100px;
  height: 40px;
  color: #344054;

  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #d0d5dd;
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;

  border-radius: 8px;
  background: #fff;

  cursor: pointer;

  :hover {
    opacity: 0.7;
  }
  @media (max-width: 600px) {
    display: none;
  }
`;

export const ButtonAdd = styled.button`
  color: #fff;

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;

  border-radius: 8px;
  border: 1px solid #f08019;
  background: #f08019;

  box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);

  display: flex;
  padding: 10px 16px;
  justify-content: center;
  align-items: center;
  gap: 8px;

  cursor: pointer;

  :hover {
    opacity: 0.7;
  }

  @media (max-width: 600px) {
    width: 100%;
    margin-left: -16px;
    margin-top: 16px !important;
  }
`;
