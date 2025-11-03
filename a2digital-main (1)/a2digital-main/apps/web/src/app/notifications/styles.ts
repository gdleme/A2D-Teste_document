import styled from 'styled-components';

export const Container = styled.div``;

export const ContainerNotifications = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 3rem;
`;

export const NotificationItem = styled.div<{ selected: boolean }>`
  display: flex;
  background: ${(props) => (props.selected ? '#f2e6e1' : '#FFFCFB')};
  border: ${(props) => (props.selected ? '0.5px solid #eb6209' : 'none')};
  padding: 10px 0;

  &:nth-child(even) {
    background: #fffcfb;
    border: none;
  }

  &:nth-child(odd) {
    background: #f2e6e1;
    border: 0.5px solid #eb6209;
  }
`;

export const NotificationDate = styled.p`
  padding: 0 3rem;
  color: var(--black);
  text-align: center;
  font-size: 1.6rem;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  text-transform: uppercase;
`;

export const NotificationDescription = styled.p<{ selected: boolean }>`
  color: ${(props) => (props.selected ? 'var(--black)' : 'rgba(0, 0, 0, 0.70)')};
  font-size: 1.4rem;
  font-style: normal;
  font-weight: 500;
  line-height: 20px;
  padding-right: 10px;
`;
