import styled from 'styled-components';

export const Container = styled.div`
  width: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  position: fixed;
  bottom: 2rem;
  right: 2rem;

  border-radius: 25px;
  background: var(--primary);

  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
  cursor: pointer;
`;
