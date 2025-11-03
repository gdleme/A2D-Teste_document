import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  padding: 4vh 0 0;
`;

export const ContainerHeader = styled.div`
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #BAB6BC;
`;

export const ContainerSearchbar = styled.div`
   margin-bottom: 10px;
   z-index: 11;
`;

export const ContainerInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  margin-bottom: 8px;
`;

export const ContainerUserData = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

export const UserName = styled.p`
  color: var(--black);
  font-size: 1.6rem;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  span {
    font-weight: 700;
  }
`;

export const UserRole = styled.p`
  font-size: 1.2rem;
  font-style: normal;
  font-weight: 400;
`;
