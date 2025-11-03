import styled from 'styled-components';

export const Container = styled.div`
  display: flex;

  gap: 16px;

  flex-wrap: wrap;

  @media (max-width: 1280px) {
    & > div {
      flex-wrap: wrap;
    }

    & > div:nth-child(1) > div {
      flex: 1 1 calc(33% - 16px);
    }

    & > div:nth-child(2) > div {
      flex: 1 1 calc(50% - 16px);
    }
  }

  @media (max-width: 1024px) {
    & > div {
      flex-wrap: wrap;
    }

    & > div:nth-child(1) > div {
      flex: 1 1 calc(50% - 16px);
    }
  }

  @media (max-width: 768px) {
    & > div {
      flex-wrap: nowrap;
      flex-direction: column;
      flex: 1 1 calc(100% - 16px);
    }

    & > div:nth-child(1) > div {
      flex: 1 1 calc(100% - 16px);

      margin-top: 0;
    }

    & > div:nth-child(2) > div {
      flex: 1 1 calc(100% - 16px);
      margin-top: 0;
    }
  }
`;

export const GroupCard = styled.div`
  flex: 1 1 calc(50% - 16px);
  display: flex;

  gap: 16px;
`;

export const Card = styled.div`
  display: flex;
  padding: 16px;
  flex: 1;
  height: 128px;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  border-radius: 16px;
  background: white;

  margin-top: 16px;
`;

export const Title = styled.p`
  color: #7d7d7d;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.4px;
`;

export const SubTitle = styled.p`
  color: #734a00;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.2px;
`;

export const Values = styled.p`
  color: #ffa500;
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.2px;
`;

export const SubOrder = styled.p`
  color: #734a00;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.2px;
`;

export const OrderValues = styled.p`
  color: #7d7d7d;
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.2px;
`;
