import { Modal as ModalUI } from '@mui/material';
import Link from 'next/link';
import styled from 'styled-components';

export const ContainerInputs = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;

  gap: 20px;
  margin-bottom: 20px;

  .governance-textField {
    @media (max-width: 788px) {
      width: 100% !important;
      min-width: 0;
      flex: none !important;
    }
  }

  .border-left {
    .MuiOutlinedInput-notchedOutline {
      border-color: #667085 !important;
      border-left: 5px solid #667085 !important;
    }
  }

  .governance-textField-selected {
    @media (max-width: 788px) {
      width: 85% !important;
    }
  }
`;

export const ContainerHistoric = styled.div`
  border-radius: 4px;
  border: 0.5px solid #667085;

  padding: 45px 40px 20px;

  position: relative;

  margin-bottom: 20px;
`;

export const HistoricTitle = styled.p`
  color: #eb6209;

  font-family: var(--font-roboto);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;

  position: absolute;
  top: -12px;
  left: 20px;

  background: white;
  padding: 0 10px;
`;

export const ButtonHistoric = styled(Link)`
  position: absolute;
  right: 20px;
  top: 20px;

  color: #667085;
  text-align: right;
  font-family: var(--font-roboto);
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 16px;
  text-decoration-line: underline;
  text-decoration-style: solid;
  text-decoration-skip-ink: none;
  text-decoration-thickness: auto;
  text-underline-offset: auto;
  text-underline-position: from-font;

  cursor: pointer;
`;

export const ContainerHeader = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 20px;

  .container-select-input-governance {
    width: 300px;

    @media (max-width: 788px) {
      width: 100%;
    }
  }

  div:nth-child(1) {
    @media (max-width: 788px) {
      width: 100%;
    }
  }
`;

export const ButtonExport = styled.button`
  width: 120px;
  height: 40px;
  border-radius: 8px;
  border: 1px solid #f08019;
  background: white;
  /* Shadow/xs */
  box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);

  color: #f08019;

  /* Text sm/Medium */
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px; /* 142.857% */

  cursor: pointer;

  &:hover {
    opacity: 0.7;
  }

  @media (max-width: 788px) {
    width: 100% !important;
  }
`;

export const ContainerPDFBuilder = styled.div`
  display: flex;
  justify-content: center;
  aligni-tems: center;
  position: relative;
  width: 100%;
  height: 100%;
`;

export const ContainerSelected = styled.div`
  display: flex;
  width: 30px;
  height: 30px;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;

  border-radius: 100px;
  border: 1px solid #eb6209;
`;

export const StatusUpdate = styled.p`
  color: #667085;
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 300;
  line-height: 24px; /* 171.429% */

  @media (max-width: 788px) {
    width: 100%;
    text-align: center;
  }
`;

export const ContainerSpinner = styled.div`
  position: fixed;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;

  z-index: 1111111;
`;

export const Modal = styled(ModalUI)`
  display: flex;
  justify-content: center;
  align-items: center;
`;
