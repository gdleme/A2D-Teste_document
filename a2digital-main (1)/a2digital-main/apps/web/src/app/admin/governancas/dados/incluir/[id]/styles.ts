import Link from 'next/link';
import styled from 'styled-components';

export const NewCard = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  padding: 5px 0;

  @media (max-width: 768px) {
    .governance-text-field {
      flex: none !important;
      width: 100%;
    }
  }
`;

export const ContainerMenu = styled.div`
  .governance-include-menu {
    width: 300px;
    margin-top: -1px;

    ul {
      width: 325px;
    }

    @media (max-width: 768px) {
      width: 100% !important;
      ul {
        width: 100%;
      }
    }
  }
  @media (max-width: 768px) {
    width: 94%;
  }
`;

export const Button = styled.button`
  height: 40px;
  border-radius: 8px;
  border: 1px solid #f08019;
  box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
  background-color: transparent;
  display: flex;
  padding: 0 16px;
  justify-content: center;
  align-items: center;
  cursor: pointer;

  &:hover {
    opacity: 0.7;
  }

  color: #f08019;

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const ButtonLink = styled(Link)`
  height: 40px;
  border-radius: 8px;
  border: 1px solid #f08019;
  box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
  background-color: transparent;
  display: flex;
  padding: 0 16px;
  justify-content: center;
  align-items: center;
  cursor: pointer;

  &:hover {
    opacity: 0.7;
  }

  color: #f08019;

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;
