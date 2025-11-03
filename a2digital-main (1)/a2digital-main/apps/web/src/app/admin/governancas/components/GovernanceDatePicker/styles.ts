import styled from 'styled-components';

export const Container = styled.div`
  .MuiInputBase-root {
    background: white !important;
    height: 40px !important;
    border-radius: 8px;
    border: solid 2px #d0d5dd !important;
  }

  .MuiInputBase-root:hover {
    border: solid 2px var(--primary) !important;
  }

  .MuiFormLabel-root {
    font-family: var(--font-roboto);
    font-size: 14px;
    color: #667085;
    padding: 0 5px;
    background: white !important;
  }
  .MuiFormLabel-root.Mui-focused {
    color: var(--primary);
    font-size: 14px;
    top: 0;
  }
  .MuiFormLabel-root.Mui-disabled {
    color: #667085;
    top: -5px;
  }
  .MuiOutlinedInput-notchedOutline {
    border: none !important;
  }
  .MuiOutlinedInput-root .Mui-focused {
    border: 2px solid var(--primary) !important;
  }

  @media (max-width: 768px) {
    width: 100%;
    .MuiFormControl-root {
      width: 100%;
    }
  }
`;
