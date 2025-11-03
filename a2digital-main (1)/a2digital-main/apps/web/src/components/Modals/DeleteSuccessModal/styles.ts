import { fontSize, heightPixel, lineheight, widthPixel } from '@/utils';
import ModalUI from '@mui/material/Modal';
import styled from 'styled-components';

export const Container = styled(ModalUI)`
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Card = styled.div({
  width: 'calc(50vw - 4.8rem)',
  border: '2px solid var(--red)',
  maxWidth: 'calc(600px - 4.8rem)',
  position: 'absolute',
  top: '50%',
  left: '50%',
  outline: 'none',
  transform: 'translate(-50%, -50%)',
  display: 'flex',
  backgroundColor: '#ffffff',
  boxShadow: '0px 0px 18px 0px rgba(0, 0, 0, 0.75)',
  borderRadius: '20px',
  padding: '2.4rem',
  flexDirection: 'column',
  alignItems: 'center'
});

export const Title = styled.p({
  color: 'var(--neutral-30)',
  textAlign: 'center',
  fontSize: '28px',
  fontStyle: 'normal',
  fontWeight: '400',
  lineHeight: '36px',
  margin: '1.6rem 0'
});

export const ContainerInfo = styled.div({
  display: 'flex',
  gap: '4rem',
  margin: `${heightPixel(26)} 0 ${heightPixel(40)}`
});

export const UserName = styled.p({
  color: 'var(--neutral-30)',
  textAlign: 'center',
  fontSize: fontSize(14),
  fontStyle: 'normal',
  fontWeight: '400',
  lineHeight: lineheight(20)
});

export const Close = styled.p({
  position: 'absolute',
  fontSize: fontSize(18),
  right: widthPixel(16),
  top: heightPixel(16),
  fontWeight: '500',
  cursor: 'pointer',
  '&:hover': {
    opacity: 0.1
  }
});
