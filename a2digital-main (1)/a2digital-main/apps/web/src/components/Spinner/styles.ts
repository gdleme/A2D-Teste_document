import styled, { keyframes } from 'styled-components';

const spinnerAnimation = keyframes`
from {
  transform: rotate(0deg);
}
to {
  transform: rotate(360deg);
}
`;

export const Spinner = styled.div`
  height: 18px;
  width: 18px;
  border: 4px solid #d1d5db;
  border-top-color: white;
  border-radius: 50%;
  animation: ${spinnerAnimation} 800ms linear infinite;
`;
