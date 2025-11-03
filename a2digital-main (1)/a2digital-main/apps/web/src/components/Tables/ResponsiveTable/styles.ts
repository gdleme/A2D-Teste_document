import {
  Table as table,
  Tbody as tbody,
  Td as td,
  Th as th,
  Thead as thead,
  Tr as tr
} from 'react-super-responsive-table';
import 'react-super-responsive-table/dist/SuperResponsiveTableStyle.css';
import styled from 'styled-components';

export const Container = styled.div``;

export const Table = styled(table)`
  width: 100%;
  border-collapse: collapse;
`;

export const Thead = styled(thead)`
  border-bottom: 1px solid #eaecf0;
  background: #fcfcfd;
  height: 44px;
  color: #667085;

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 18px;

  @media (max-width: 600px) {
    background: white;
  }
`;

export const Tbody = styled(tbody)`
  background-color: white;
`;

export const Tr = styled(tr)`
  border-bottom: 1px solid #ccc;
`;

export const Th = styled(th)`
  padding: 8px 0;
  text-align: left;

  & > svg {
    cursor: pointer;

    margin-bottom: -4px;

    margin-left: 6px;
  }
`;

export const Checkbox = styled.div<{ checked: boolean }>`
  width: 20px;
  height: 20px;

  display: flex;

  align-items: center;
  justify-content: center;

  border-radius: 6px;
  border: 2px solid ${(props) => (props.checked ? '#f08019' : '#D0D5DD')};
  background: #f7faff;

  cursor: pointer;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 20px;
  flex-wrap: wrap;
`;

export const PageButton = styled.button<{ active?: boolean }>`
  margin: 0 5px;
  padding: 8px 16px;
  border: 1px solid #f08019;
  background-color: ${(props) => (props.active ? '#F08019' : '#fff')};
  color: ${(props) => (props.active ? '#fff' : '#F08019')};
  cursor: pointer;
  border-radius: 4px;
  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;
`;

export const Td = styled(td)`
  position: relative;
  padding: 12px 0;
  border-bottom: 1px solid #eaecf0;

  color: #667085;

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
`;

export const ActionsModal = styled.div`
  position: fixed;
  border: 1px solid #f2f4f7;
  padding: 8px;
  width: 160px;
  border-radius: 8px;
  box-shadow: 0 4px 4px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  z-index: 10;
  background-color: #fff;
`;

export const ActionButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  font-size: 1em;
  &:hover {
    color: #007bff;
  }
`;

export const ActionButtonItem = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 100%;
  height: 38px;
  background: white;
  font-family: var(--font-roboto);
  font-size: 12px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  position: relative;

  svg {
    position: absolute;

    left: 10px;

    path {
      stroke: #6c778b;
    }
  }
  &:hover {
    background-color: #f2f4f7;
  }
`;

export const ContainerTable = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9;
`;

export const Checked = styled.p`
  width: 10px;
  height: 2px;

  background-color: #f08019;

  border-radius: 6px;
`;

export const ContainerCheckbox = styled.div<{ $checked: boolean | undefined }>`
  display: flex;
  align-items: center;
  opacity: 1;
  justify-content: center;
  width: ${(props) => (props.$checked ? 23 : 20)}px;
  height: ${(props) => (props.$checked ? 23 : 20)}px;
  border-radius: 6px;
  border: ${(props) => (props.$checked ? 'none' : '2px solid #f7faff')};
  background: ${(props) => (props.$checked ? '#F08019' : '#FFF')};

  @media (max-width: 768px) {
    display: none;
  }
`;

export const ContainerSpinner = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 20px;
`;

export const ContainerDescription = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 20px;

  text-align: center;

  color: #101828;

  font-family: var(--font-roboto);
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;
`;

export const ContainerInfoMessage = styled.div`
  position: absolute;
  top: 10px;
  left: 50px;

  padding: 5px 10px;
  border-radius: 6px;
  background: #fff;
  z-index: 2;
  user-select: none;

  color: #000;
  font-family: var(--font-roboto);
  font-size: 10px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
`;
