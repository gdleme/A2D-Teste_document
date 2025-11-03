import Link from 'next/link';
import styled from 'styled-components';

export const ContainerCountList = styled.div`
  display: flex;
  padding: 5px 15px;
  align-items: center;
  gap: 10px;
  border-radius: 6px;
  background: rgba(240, 128, 25, 0.05);
  width: fit-content;

  color: var(--Dark-Gray, #454545);
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 14px;

  margin-top: 10px;
`;

export const CardHeader = styled.div`
  display: flex;
  margin-bottom: 24px;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    padding: 0;

    .flex-none {
      display: none !important;
    }
  }

  .governance-include-menu {
    height: 44px;
    button:nth-child(1) {
      color: #aaaaaa;
    }
  }
`;

export const Button = styled(Link)`
  color: #fff;
  user-select: none;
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

  &:hover {
    opacity: 0.7;
  }

  @media (max-width: 600px) {
    width: 100%;
  }
`;

export const ButtonDefault = styled.button`
  display: flex;
  width: 120px;
  height: 40px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 8px;
  border: 1px solid #f08019;

  box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);

  color: #f08019;

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;

  background: transparent;
  cursor: pointer;

  &:hover {
    opacity: 0.7;
  }

  @media (max-width: 768px) {
    width: 100% !important;
  }
`;

export const Status = styled.div<{ $isActive: boolean }>`
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: ${(props) => (props.$isActive ? '#037847' : '#B3261E')};
`;
