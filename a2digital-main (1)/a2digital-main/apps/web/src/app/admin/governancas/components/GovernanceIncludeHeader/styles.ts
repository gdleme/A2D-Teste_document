import styled from 'styled-components';

export const Container = styled.div`
  position: relative;
  margin-bottom: 20px;
`;

export const Title = styled.p`
  color: var(--A2-ref-neutral-neutral30, #4D4542);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 20px; /* 125% */
`;

export const ButtonClose = styled.button`
  border: none;
  outline: none;
  
  position: absolute;
  right: 0;
  top: 0;
  
  background: transparent;
  
  cursor: pointer;
`;
