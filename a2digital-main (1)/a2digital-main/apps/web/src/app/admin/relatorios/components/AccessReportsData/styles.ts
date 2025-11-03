import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;

  display: flex;
  gap: 10px;
  flex-wrap: wrap;

  justify-content: space-between;
`;

export const UsersDataTitle = styled.h2`
  color: #131313;
  font-family: var(--font-roboto);
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.2px;

  @media (max-width: 1280px) {
    font-size: 18px;
  }

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

export const UsersDataCount = styled.p`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 28px;
  color: #131313;
  font-size: 48px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -2px;

  @media (max-width: 1280px) {
    font-size: 40px;

    margin-top: 20px;
  }

  @media (max-width: 768px) {
    font-size: 32px;

    margin-top: 16px;
  }
`;

export const UsersDataDescription = styled.p`
  color: #454545;

  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: -0.3px;

  margin-top: 8px;

  @media (max-width: 1280px) {
    font-size: 12px;
  }

  @media (max-width: 768px) {
    font-size: 10px;

    margin-top: 4px;
  }
`;

export const UsersDataTotals = styled.p`
  color: #eb6209;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: -0.3px;

  cursor: pointer;

  display: flex;
  align-items: center;

  position: absolute;

  bottom: 20px;

  @media (max-width: 1280px) {
    font-size: 12px;
  }
`;
