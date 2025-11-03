import styled from 'styled-components';

export const Container = styled.div({
  margin: '5rem 0 0'
});

export const ContainerCheckbox = styled.div({});

export const CheckboxTitle = styled.div({
  fontSize: '1.6rem',
  fontStyle: 'normal',
  fontWeight: '700',
  lineHeight: '24px'
});

export const CheckboxItem = styled.div`
  display: flex;
  gap: 1.2rem;
  user-select: none;
`;

export const CheckboxItemTitle = styled.p`
  color: var(--black);
  font-size: 1.6rem;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
`;

export const UploadInput = styled.input({
  display: 'none'
});

export const Stack = styled.div({
  width: '100%',
  display: 'flex',
  margin: '3.5rem 0 2.4rem',
  gap: '4.8rem'
});

export const ContainerFormCalendar = styled.div({
  display: 'flex',
  flexDirection: 'column',
  gap: '2.7rem'
});
