import './styles.css';

interface SuccessMessageProps {
  children: React.ReactNode;
}

export function SuccessMessage({ children }: SuccessMessageProps) {
  return <p className="success-message-container-10">{children}</p>;
}
