import styled from 'styled-components';

export const Container = styled.div`
  &.MuiDateCalendar-root {
    background: red !important;
  }

  .MuiFormLabel-root {
    color: #101828;
    font-family: var(--font-roboto);
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 16px;
    letter-spacing: -0.48px;
    padding-top: 2px !important;
  }
`;

export const Footer = styled.div`
  position: absolute;
  bottom: 0;

  width: 100%;

  display: flex;

  justify-content: space-between;
`;

export const FooterButton = styled.button`
  border: none;
  outline: none;

  background: transparent;

  height: 40px;
  cursor: pointer;

  color: #8b898f;
  text-align: center;

  font-family: var(--font-roboto);
  font-size: var(--Label-Large-Size, 14px);
  font-style: normal;
  font-weight: 500;
  line-height: var(--Label-Large-Line-Height, 20px); /* 142.857% */
  letter-spacing: var(--Label-Large-Tracking, 0.1px);
`;

export const Stack = styled.div`
  display: flex;

  gap: 30px;
`;
