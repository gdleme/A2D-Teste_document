import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  min-height: 100vh;

  background-color: #f6f6f6;
`;

export const Title = styled.p`
  color: #667085;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;

  margin-bottom: 25px;

  @media (max-width: 1280px) {
    text-align: center;
  }
`;

export const Content = styled.div`
  padding: 25px 30px;
  padding-left: 125px;

  max-width: 1500px;

  @media (max-width: 768px) {
    padding-left: 25px;
  }
`;

export const Header = styled.div`
  display: flex;
  gap: 8px;

  flex-wrap: wrap;

  @media (max-width: 768px) {
    margin-bottom: 25px;
  }
`;

export const Card = styled.div`
  display: flex;
  flex: 1;
  width: 100%;
  height: calc(261.612px - 48px);
  min-width: calc(320px - 48px);
  min-height: calc(261px - 48px);
  padding: 24px;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;

  border-radius: 16px;
  background: var(--White, #fff);

  position: relative;
`;

export const CardTitle = styled.p`
  color: #667085;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.2px;
`;

export const CardValue = styled.p`
  color: var(--Black, #131313);
  font-size: 48px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -2px;

  margin-top: 20px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

export const CardItem = styled.p`
  color: var(--Dark-Gray, #454545);
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: -0.3px;
`;

export const CardLink = styled.div`
  color: #eb6209;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: -0.3px;

  font-family: var(--font-roboto);

  position: absolute;
  bottom: 24px;

  & > svg {
    width: 20px;
    height: 20px;
    margin-bottom: -5px;
  }

  cursor: pointer;
`;

export const CardLinkItem = styled.div`
  display: flex;
  color: #eb6209;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: -0.3px;

  font-family: var(--font-roboto);

  & > svg {
    width: 20px;
    height: 20px;
    margin-bottom: -5px;
    margin-right: 5px;
  }

  cursor: pointer;
`;

export const CardItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

export const Grafic = styled.div<{ type?: 'user' | 'order' | 'company' }>`
  display: flex;

  gap: 16px;

  flex-wrap: wrap;

  & > div {
    width: 45%;
  }

  & > div > div:nth-child(2) {
    display: flex;
    gap: 16px;
  }

  @media (max-width: 1280px) {
    & > div {
      width: 100%;
    }

    & > div > div:nth-child(1) {
      margin-top: 16px;
    }
  }

  @media (max-width: 1024px) {
    & > div {
      width: 100%;
    }

    & > div > div:nth-child(2) {
      margin-top: 16px;
    }
  }

  @media (max-width: 768px) {
    & > div {
      width: 100%;
    }

    & > div > div:nth-child(2) {
      flex-direction: column;
    }
  }
`;

export const Details = styled.div`
  display: flex;
  gap: 16px;

  width: 85%;
`;

export const CardDetails = styled.div`
  display: flex;
  padding: 16px;

  width: calc(100% - 32px);
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;

  border-radius: 16px;
  background: var(--White, #fff);

  position: relative;
`;

export const CardDetailTitle = styled.p`
  color: var(--Mid-Gray, #7d7d7d);
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.4px;
`;

export const CardDetailSubTitle = styled.p`
  color: var(--Dark-Orange, #734a00);
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.2px;
`;

export const CardDetailValues = styled.p`
  color: var(--Orange, #ffa500);
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.2px;
`;

export const CardCompanyDetail = styled.p`
  color: var(--Dark-Orange, #734a00);
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: -0.3px;
`;

export const CardOrderDetail = styled.p`
  color: var(--Dark-Orange, #734a00);
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: -0.3px;
`;
