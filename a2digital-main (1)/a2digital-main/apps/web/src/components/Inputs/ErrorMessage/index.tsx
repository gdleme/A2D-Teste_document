import * as S from './styles';

interface ErrorMessageProps {
  color: string;
  children: string;
}
export function ErrorMessage(props: ErrorMessageProps) {
  return <S.Message color={props.color}>{props.children}</S.Message>;
}
