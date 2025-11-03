import styled from 'styled-components';

export const Container = styled.button({
  border: 'none',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  background: 'transparent',
  ':hover': { cursor: 'pointer', opacity: '0.7' }
});
