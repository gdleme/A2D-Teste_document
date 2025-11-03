import Modal from '@mui/material/Modal';

import { CustomSpinner } from '@/components/Spinner';
import './styles.css';

interface Props {
  open: boolean;
  name: string;
  message: string;
  isLoading: boolean;
  onClose: () => void;
  onSubmit: () => void;
  setMessage: (message: string) => void;
}
export function SendEmailModal({
  open,
  name,
  isLoading,
  onClose,
  onSubmit,
  message,
  setMessage
}: Props) {
  return (
    <Modal open={open} onClose={onClose}>
      <div className="send-email-modal-container">
        <p>Olá, {name}!</p>
        <p>Sua mensagem será respondida via e-mail.</p>

        <input
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Escreva aqui sua mensagem"
        />

        <div className="button-groups">
          <button onClick={onClose}>Cancelar</button>
          <button disabled={isLoading} onClick={onSubmit}>
            {isLoading ? <CustomSpinner /> : 'Enviar mensagem'}
          </button>
        </div>
      </div>
    </Modal>
  );
}
