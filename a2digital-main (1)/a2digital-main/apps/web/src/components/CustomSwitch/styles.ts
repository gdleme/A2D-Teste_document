import styled from 'styled-components';

export const Container = styled.div`
  .switch-on-container {
    width: 65px;
    height: 30px;
    flex-shrink: 0;
    border-radius: 100px;
    background-color: #eb6209;
    border: 1px solid #eb6209;
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }
  .switch-off-container {
    width: 65px;
    height: 30px;
    flex-shrink: 0;
    border-radius: 100px;
    background-color: #f2e6e1;
    border: 2px solid #85736c;
    display: flex;
    align-items: center;
    justify-content: flex-start;
  }
  .dot-on {
    width: 28px;
    height: 26px;
    background-color: white;
    border-radius: 50%;
    margin-right: 4px;
  }
  .dot-off {
    width: 20px;
    height: 20px;
    background-color: #85736c;
    border-radius: 50%;
    margin-left: 4px;
  }
  :hover {
    .dot-on {
      background-color: white !important;
    }
    .dot-off {
      background-color: #85736c !important;
    }
  }
  cursor: pointer;
`;
