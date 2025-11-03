import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;

  padding: 20px 24px;

  background: var(--white);

  border-radius: 10px;

  overflow: hidden;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    div:nth-child(1) > p  {
      text-align: center;
    }
    
    div:nth-child(2) {
      flex-direction: column;
      
      button {
        width: 100% !important;
      }
    }
  }

  @media (max-width: 1280px) {
    flex-direction: column;
    gap: 16px;
  }
`;

export const Title = styled.p`
  color: #101828;

  font-size: 18px;
  font-style: normal;
  font-weight: 500;
  line-height: 28px;

  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 24px;
  }
`;

export const Description = styled.p`
  color: #667085;

  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;

  @media (max-width: 768px) {
    font-size: 12px;
    line-height: 18px;
  }
`;

export const ButtonFilters = styled.button`
  color: #344054;

  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;

  display: flex;
  padding: 10px 16px;
  justify-content: center;
  align-items: center;
  gap: 8px;

  border-radius: 8px;
  background: var(--White, #fff);

  border: none;
  outline: none;

  cursor: pointer;

  font-family: var(--font-roboto);

  @media (max-width: 768px) {
    padding: 8px 12px;
    font-size: 12px;
  }
`;

export const ButtonExport = styled.div`
  color: #344054;
  user-select: none;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;

  display: flex;
  font-family: var(--font-roboto);

  padding: 10px 16px;
  justify-content: center;
  align-items: center;
  gap: 8px;

  border-radius: 8px;
  border: 1px solid #d0d5dd;
  background: var(--White, #fff);

  cursor: pointer;

  @media (max-width: 768px) {
    padding: 8px 12px;
    font-size: 12px;
  }
`;

export const ExportModal = styled.div`
  font-family: var(--font-roboto);
  position: fixed;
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
    width: 84%;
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

export const InputSearch = styled.div`
  width: 300px;
  display: flex;
  padding: 10px 16px;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
  flex: 1 0 0;

  max-width: 300px;
  border-radius: 8px;
  border: 1px solid #d0d5dd;
  background: var(--White, #fff);

  & > svg {
    cursor: pointer;

    :hover {
      opacity: 0.7;
    }
  }

  input::placeholder {
    color: rgba(52, 64, 84, 0.19);
    font-family: var(--font-roboto);
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 20px;
  }

  @media (max-width: 768px) {
    width: 100%;
    padding: 8px 12px;
  }
`;

export const Input = styled.input`
  flex: 1;
  background-color: var(--white, #fff);

  font-family: var(--font-roboto);

  outline: none;
  border: none;

  color: #667085;

  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;

  @media (max-width: 768px) {
    font-size: 12px;
    line-height: 18px;
  }
`;

export const Footer = styled.div`
  & > p {
    color: #333;
    font-size: 16px;
    line-height: 1.5;
    margin: 10px 0;
    text-align: center;
    font-weight: bold;

    cursor: pointer;

    user-select: none;

    transition:
      color 0.3s ease,
      font-size 0.3s ease;

    &:hover {
      color: #ffa500;
      font-size: 18px;
    }
  }
`;
