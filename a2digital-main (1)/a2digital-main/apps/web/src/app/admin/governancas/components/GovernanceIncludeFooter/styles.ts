import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
`;

export const Button = styled.button`
  display: flex;
  padding: 10px 16px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  width: fit-content;
  border-radius: 8px;
  background: transparent;
  border: 1px solid #f08019;
  box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);

  color: #f08019;

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;

  cursor: pointer;
  user-select: none;

  &:hover {
    opacity: 0.7;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const ContainerFiles = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
  }
`;

export const File = styled.div`
  color: #4D4542;
  
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  
  user-select: none;

  .delete {
    path {
      stroke: #757575;
    }
    margin-left: 20px;
  }
  
  .download {
    width: 18px;
    height: 18px;
    margin-left: 10px;
    path {
      fill: #757575;
    }
  }

  svg {
    cursor: pointer;
    margin-bottom: -3px;
    &:hover {
      opacity: 0.7;
    }
  }
`;

export const ButtonSave = styled.button`
  display: flex;
  padding: 10px 16px 10px 12px;
  justify-content: center;
  align-items: center;
  gap: 8px;

  color: ${(props) => (props.disabled ? '#6c778b' : '#EB6209')};
  text-align: center;
  
  svg path {
    fill: ${(props) => (props.disabled ? '#6c778b' : '#EB6209')};
  }
  
  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: 0.1px;
  
  outline: none;
  background: transparent;
  border: none;
  cursor: pointer;
  user-select: none;
  &:hover {
    opacity: ${(props) => (props.disabled ? 1 : 0.7)};
  }
  
  @media (max-width: 768px) { 
    width: 100%;
    margin-top: 10px;
  }
`;
