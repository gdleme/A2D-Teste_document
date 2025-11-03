import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  height: 30px;
  padding: 0 10px;
  justify-content: center;
  align-items: center;
  gap: 6px;

  border-radius: 16px;
  background: #ecfdf3;
`;

export const Circle = styled.div`
  width: 8px;
  height: 8px;

  border-radius: 4px;

  background-color: #14ba6d;
`;

export const Title = styled.p`
  color: #037847;
  text-align: center;

  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  line-height: 18px;
`;
