import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  height: 100%;
  background: #f6f6f6;
`;

export const Title = styled.p`
  color: #667085;

  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;

  margin-bottom: 25px;

  @media (max-width: 768px) {
    font-size: 18px;
    text-align: center;
  }
`;

export const Content = styled.div`
  margin-left: 80px;

  max-width: 1500px;

  padding: 30px 25px;

  @media (max-width: 1024px) {
    padding: 20px;
  }

  @media (max-width: 768px) {
    padding: 15px;
  }

  @media (max-width: 540px) {
    padding-left: 20px;
    margin-left: 0;
    padding-top: 70px;
  }
`;

export const ContainerGrafic = styled.div`
  display: flex;
  gap: 25px;

  flex-wrap: wrap;

  @media (max-width: 768px) {
    margin: 25px 0;
  }
`;
