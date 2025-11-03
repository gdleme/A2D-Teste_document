'use client';
import * as Styled from './styles';

interface ComponentProps {
  children: React.ReactNode;
  styles?: React.CSSProperties;
}

export function NewTitle(props: ComponentProps) {
  return <Styled.Title style={props.styles}>{props.children}</Styled.Title>;
}

export function NewDescription(props: ComponentProps) {
  return <Styled.Description style={props.styles}>{props.children}</Styled.Description>;
}

export function ContainerCountList({ children }: { children: React.ReactNode }) {
  return <Styled.ContainerCountList>{children}</Styled.ContainerCountList>;
}
