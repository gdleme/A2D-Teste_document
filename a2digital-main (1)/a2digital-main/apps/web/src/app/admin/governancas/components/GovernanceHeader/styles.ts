import Link from 'next/link';
import styled from 'styled-components';

export const Button = styled.button`
  display: flex;
  padding: 10px 16px;
  justify-content: center;
  align-items: center;
  gap: 8px;

  border-radius: 8px;
  border: 1px solid #f08019;

  box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);

  background: transparent;

  &:hover {
    opacity: 0.7;
  }

  color: #f08019;

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px; /* 142.857% */

  @media (max-width: 768px) {
    width: 100%;
    min-width: 100%;
  }
`;

export const ExportModal = styled.div`
  top: 50px;

  font-family: var(--font-roboto);

  position: absolute;
  width: 12rem;
  border-radius: 0.5rem;
  overflow: hidden;
  text-align: center;
  transform-origin: top right;
  box-shadow: 0 0.2rem 0.5rem #0004;
  transition: 0.2s;

  opacity: 1;
  transform: scale(1);
  z-index: 100;
  user-select: none;
  & > p {
    padding: 1rem 0;
    background-color: #ffa500 !important;
    color: var(--white, #fff);
  }

  @media (max-width: 768px) {
    width: 85%;
  }
`;

export const ButtonExportCSV = styled.button`
  display: block;
  width: 100%;
  padding: 0.6rem 0;
  background-color: #fff;
  display: flex;
  justify-content: space-around;
  align-items: center;
  transition: 0.2s ease-in-out;

  border: none;
  padding: 1rem 0;

  &:hover {
    font-size: 16px;
    font-weight: bold;
  }
`;

export const ButtonExportPDF = styled.button`
  display: block;
  width: 100%;
  padding: 0.6rem 0;
  background-color: #fff;
  display: flex;
  justify-content: space-around;
  align-items: center;
  transition: 0.2s ease-in-out;

  border: none;
  padding: 1rem 0;

  &:hover {
    font-size: 16px;
    font-weight: bold;
  }
`;

export const HistoryMenuModal = styled.div`
  position: absolute;
  top: 38%;
  right: 40px;

  width: calc(224px - 24px);
  padding: 10px 16px;

  background-color: white;
  border-radius: 6px;
  border: 1px solid var(--slate-100, #f1f5f9);

  box-shadow: 0px 4px 6px 0px rgba(0, 0, 0, 0.09);
  z-index: 999999999999;
`;

export const HistoryMenuTitle = styled.p`
  color: #eb6209;

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 20px;
`;

export const HistoryMenuItems = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;

  margin-top: 20px;
`;

export const HistoryMenuItem = styled.li`
  display: flex;
  align-items: center;
  gap: 8px;

  color: var(--slate-700, #334155);

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;

  margin-bottom: 12px;

  cursor: pointer;

  &:hover {
    opacity: 0.5;
  }
`;

export const ButtonLink = styled(Link)`
  display: flex;
  padding: 10px 16px;
  justify-content: center;
  align-items: center;
  gap: 8px;

  border-radius: 8px;
  border: 1px solid #f08019;

  box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);

  background: transparent;

  &:hover {
    opacity: 0.7;
  }

  color: #f08019;

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px; /* 142.857% */

  @media (max-width: 768px) {
    width: 100%;
    min-width: 100%;
  }
`;
