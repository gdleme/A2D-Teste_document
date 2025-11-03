import styled from 'styled-components';

export const Container = styled.div`
  padding-bottom: 2.4rem;
`;

export const Description = styled.p`
  color: var(--neutral-30);
  font-size: 1.6rem;
  font-style: normal;
  font-weight: 500;
  line-height: 24px;
  margin-top: -8vh;
  margin-bottom: 5vh;
`;

export const Actions = styled.div`
  display: flex;
  gap: 3.2rem;
  justify-content: center;
  align-items: center;
`;

export const ActionItem = styled.div`
  cursor: pointer;
  &:hover {
    opacity: 0.7;
  }
`;

export const ContainerHeaderTable = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 3rem 0 3rem;
`;

export const ContainerFilter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f2e6e1;
  padding: 0 2.4rem;
  gap: 3rem;
`;

export const ButtonRemove = styled.button`
  box-shadow:
    0px 1px 3px 1px rgba(0, 0, 0, 0.15),
    0px 1px 2px 0px rgba(0, 0, 0, 0.3);
  background: #ede0db;
  padding: 1rem 2.4rem;
  border: none;
  border-radius: 6px;

  color: var(--primary);
  font-size: 1.4rem;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: 0.1px;

  cursor: pointer;

  ::hover {
    opacity: 0.7;
  }
`;

export const ContainerSearch = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
`;

export const SearchInput = styled.input`
  height: 100%;
  background: #f2e6e1;
  border: none;
  outline: none;
  font-size: 1.4rem;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  color: var(--neutal-30);

  &::placeholder {
    text-decoration: underline;
    font-size: 1.4rem;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
    color: var(--neutal-30);
  }
`;
