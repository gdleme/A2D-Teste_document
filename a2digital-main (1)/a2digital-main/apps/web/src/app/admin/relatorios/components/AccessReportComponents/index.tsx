import * as Styled from './styles';

import { Sidebar } from '@/components/side-bar';

interface DefaultProps {
  children: React.ReactNode;
  styles?: React.CSSProperties;
}

const ContainerLayout = ({ children, styles, title }: DefaultProps & { title: string }) => {
  return (
    <Styled.Container style={styles}>
      <Sidebar />
      <Styled.Content>
        <Styled.Title>{title}</Styled.Title>
        {children}
      </Styled.Content>
    </Styled.Container>
  );
};

export const StyledAccessReport = { ContainerLayout, ...Styled };
