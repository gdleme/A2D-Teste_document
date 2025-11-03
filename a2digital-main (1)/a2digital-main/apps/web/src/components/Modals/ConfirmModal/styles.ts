import { fontSize, heightPixel, widthPixel } from '@/utils';
import { Modal as ModalUI } from '@mui/material';
import styled from 'styled-components';

export const Container = styled(ModalUI)`
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const ContainerModal = styled.div({
  width: '600px',
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  display: 'flex',
  outline: 'none',
  backgroundColor: '#ffffff',
  borderRadius: '20px',
  padding: '2.4rem',
  flexDirection: 'column',
  alignItems: 'center'
});

export const Title = styled.p({
  color: 'var(--black)',
  textAlign: 'center',
  fontSize: '20px',
  fontStyle: 'normal',
  fontWeight: '400',
  lineHeight: '36px',
  margin: '1.6rem 0'
});

export const Close = styled.p({
  position: 'absolute',
  fontSize: '18px',
  right: '16px',
  top: '16px',
  fontWeight: '500',
  cursor: 'pointer',
  '&:hover': {
    opacity: 0.1
  }
});

export const Description = styled.p`
  color: #000;
  font-family: var(--font-roboto);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 36px; 
`;

export const ButtonsContainer = styled.div({
  display: 'flex',
  gap: '16px',
  marginTop: '10px'
});

export const ConfirmButton = styled.button`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;

  width: 150px;
  border-radius: 6px;
  color: white;
  background: var(--A2-sys-light-primary, #EB6209);
  border: none;
  cursor: pointer;

  &:hover {
    opacity: 0.7;
  }
`;

export const CancelButton = styled.button`
  display: flex;
  padding: 10px 16px;
  justify-content: center;
  align-items: center;
  gap: 8px;

  border-radius: 8px;
  border: 1px solid #D0D5DD;
  background: #FFF;

  border: none;
  cursor: pointer;
  &:hover {
    opacity: 0.7;
  }
`;
