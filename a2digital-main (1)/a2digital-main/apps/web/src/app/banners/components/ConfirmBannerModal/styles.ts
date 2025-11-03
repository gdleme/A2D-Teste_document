import { Modal } from '@mui/material';
import styled from 'styled-components';

export const Container = styled(Modal)``;

export const ContentModal = styled.div<{ type: 'remove' | 'send' }>`
  position: absolute;
  top: 50%;
  left: 50%;
  background: var(--white);
  transform: translate(-50%, -50%);
  padding: ${(props) => (props.type === 'remove' ? '24px 48px' : '38px 48px')};
  border-radius: 28px;
  outline: none;
  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25), 0px 4px 4px 0px rgba(0, 0, 0, 0.25);

  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 1.6rem;
`;

export const Title = styled.p`
  color: #1D1B20;
  text-align: center;
  font-size: 2.8rem;
  font-style: normal;
  font-weight: 400;
  line-height: 36px;
`;

export const Description = styled.p`
  color: #1D1B20;
  text-align: center;
  font-size: 1.6rem;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
`;

export const ContainerTextField = styled.div`
width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.6rem;
`;

export const ContainerButton = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.6rem;
  margin-top: 1rem;
`;
