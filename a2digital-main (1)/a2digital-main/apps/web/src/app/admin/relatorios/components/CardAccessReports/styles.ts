import styled from 'styled-components';

export const Container = styled.div`
  position: relative;
  display: flex;
  flex: 1 1 calc(25% - 70px);
  height: 261.612px;
  padding: 24px;
  flex-direction: column;
  gap: 8px;

  border-radius: 16px;
  background: white;

  @media (max-width: 1280px) {
    flex: 1 1 calc(33.33% - 70px);

    height: 200px;
  }

  @media (max-width: 1024px) {
    flex: 1 1 calc(50% - 70px);

    max-height: 200px;
  }

  @media (max-width: 768px) {
    flex: 1 1 calc(100% - 70px);
    max-height: 180px;
  }
`;
