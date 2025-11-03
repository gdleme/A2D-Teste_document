import * as Styled from './styles';

interface CardUsersDataProps {
  children: React.ReactNode;
}

export function CardUsersData({ children }: CardUsersDataProps) {
  return <Styled.Container>{children}</Styled.Container>;
}
