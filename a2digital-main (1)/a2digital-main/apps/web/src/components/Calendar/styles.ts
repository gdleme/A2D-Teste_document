import styled from 'styled-components';

export const Container = styled.div<{ size: string; background?: string }>((props) => ({
  width: '100%',
  boxShadow: '0px 1px 1px 0px rgba(0, 0, 0, 0.25)',
  background: '#fffcfb',
  borderRadius: '16px',
  border: 'none',
  position: 'relative',

  '.react-calendar': {
    width: '100%',
    border: 'none',
    paddingTop: '10px',
    paddingBottom: '50px',
    paddingLeft: '12px',
    paddingRight: '12px',
    borderRadius: '16px',
    boxShadow: '0px 1px 1px 0px rgba(0, 0, 0, 0.25)',
    background: props.background || '#fffcfb',
    fontFamily: 'var(--font-roboto) !important'
  },
  '.react-calendar__navigation__label__labelText': {
    fontSize: '1.6rem',
    fontWeight: 500,
    color: '#201a18'
  },
  '.react-calendar__tile': {
    fontSize: '1.4rem',
    fontWeight: 400,
    lineHeight: '24px',
    paddingLeft: '12px',
    paddingRight: '12px',
    color: '#52443d',
    '&:hover': {
      background: 'none',
      borderRadius: '50%',
      height: props.size + '!important'
    }
  },
  '.react-calendar__month-view__weekdays__weekday': {
    fontSize: '1.6rem',
    fontWeight: 500,
    lineHeight: '20px',
    color: '#201a18',
    abbr: {
      textDecoration: 'none'
    }
  },

  '.react-calendar__tile--now': {
    background: 'transparent'
  },
  '.react-calendar__tile--active': {
    borderRadius: '50%',
    height: props.size + '!important',
    background: 'var(--primary) !important',
    color: 'var(--white)'
  }
}));

export const ButtonGroup = styled.div({
  position: 'absolute',
  right: '24px',
  bottom: '18px',

  display: 'flex',
  gap: '5rem'
});

export const Button = styled.button({
  fontSize: '1.4rem',
  fontWeight: 500,
  lineHeight: '20px',
  color: 'var(--primary)',
  border: 'none',
  background: 'none',
  cursor: 'pointer',
  '&:hover': {
    opacity: 0.7
  }
});
