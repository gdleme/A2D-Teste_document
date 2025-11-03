import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  html,
  body {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  * {
    margin: 0;
    padding: 0;
  }

  html{
    font-size: 62.5%;
  }
  
  @media (max-width: 1080px) {
    html {
      font-size: 56.25%;
    }
  }
  button, a, p, h1, h2, h3, span {
    font-family: var(--font-roboto);
  }
  a {
    text-decoration: none;
  }
    :root{
      --primary: #EB6209;
      --secondary: #FFB784;
      --surface: #201A18;
      --neutral-30: #4D4542;
      --neutral-variant-30: #52443D;
      --neutral-22: #3A3330;
      --neutral-80: #D0C4C0;
      --outline: #85736C;
      --error: #BA1A1A;
      --red: #BA1A1A;
      --white: #FFFFFF;
      --black: #000000;
      --tertiary: #76777B;
      --green: #17980C;
      --grey-200: #D3D2D6;
      --grey-300: #BAB6BC;
      --transparent: transparent;
      --disabled-10: rgba(32, 26, 24, 0.12);
      --disabled-90: rgba(226, 225, 225, 0.94);

      --background: #F6F6F6;
      --foreground: #667085;
    }
    .MuiFormControl-root{
      margin: 0 !important;
      background: #fff;
    }
    input:-webkit-autofill{
        -webkit-text-fill-color: black !important;
        transition: background-color 5000s ease-in-out 0s !important;
  }
  input[type="date"]::-webkit-calendar-picker-indicator {
    display: none;
  }
`;
