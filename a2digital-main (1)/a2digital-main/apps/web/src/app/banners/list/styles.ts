import styled from 'styled-components';

export const Container = styled.div({
  display: 'flex',
  width: '100%'
});

export const ContainerTable = styled.div({
  width: '75%'
});

export const TableHeader = styled.div({
  gap: '1rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  margin: '3.6rem 0 1rem'
});

export const HeaderTitle = styled.p({
  fontSize: '4.5rem',
  fontWeight: '400',
  lineHeight: '52px',
  color: 'var(--primary)'
});

export const ButtonGroup = styled.div({
  display: 'flex',
  gap: '1rem'
});

export const ContainerInputSearch = styled.div({});

export const ContainerBanner = styled.div({});

export const ContainerPreview = styled.div({
  width: '25%'
});

export const ContainerActions = styled.div({
  display: 'flex',
  marginLeft: '2rem',
  gap: '1rem'
});

export const ActionItem = styled.div({
  cursor: 'pointer',
  '&:hover': {
    opacity: 0.7
  }
});

export const ContentPreview = styled.div({
  background: '#D9D9D9',
  margin: '2rem 0',
  border: '2px solid #D9D9D9',
  borderRadius: '4px',
  overflow: 'hidden'
});

export const BannerImage = styled.img({
  width: '100%',
  objectFit: 'contain'
});

interface CustomTableCellProps {
  isOn: boolean;
}

export const CustomTableCell = styled.td<CustomTableCellProps>`
  color: ${(props) => (props.isOn ? '#17980C' : '#D10606')};
`;
