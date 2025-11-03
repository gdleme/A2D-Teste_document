import { Modal as ModalUI } from '@mui/material';
import styled from 'styled-components';

export const Container = styled(ModalUI)`
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Card = styled.div<{ type: 'success' | 'error' | 'delete' }>((props) => ({
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  zIndex: 1111111,
  width: '60rem',
  background: 'var(--white)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  outline: 'none',
  flexDirection: 'column',
  borderRadius: '28px',
  border: props.type === 'success' ? '2px solid #17980C' : '2px solid var(--error)',
  padding: '3.4rem 50px',
  gap: '1.6rem',
  boxShadow: '0px 4px 4px 0px rgba(0, 0, 0, 0.25), 0px 4px 4px 0px rgba(0, 0, 0, 0.25)'
}));

export const Title = styled.p({
  fontSize: '2.2rem',
  fontStyle: 'normal',
  fontWeight: '400',
  lineHeight: '36px',
  color: '#201A18',
  userSelect: 'none',
  textAlign: 'center'
});

export const Button = styled.div({
  position: 'absolute',
  fontSize: '1.8rem',
  right: '1.6rem',
  top: '1.6rem',
  fontWeight: '500',
  cursor: 'pointer'
});

export const GroupButton = styled.div({
  display: 'flex',
  gap: '4rem'
});
