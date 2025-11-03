import Modal from '@mui/material/Modal';

import { CustomSpinner } from '@/components/Spinner';
import './styles.css';

interface Props {
  open: boolean;
  title: string;
  isLoading: boolean;
  onClose: () => void;
  onSubmit: () => void;
}
export function ConfirmIncludeDataModal({ open, title, isLoading, onClose, onSubmit }: Props) {
  return (
    <Modal open={open} onClose={onClose}>
      <div className="confirm-include-data-modal-container">
        <p>Atenção!</p>
        <p>{title}</p>

        <div className="button-groups">
          <button onClick={onClose}>CANCELAR</button>
          <button disabled={isLoading} onClick={onSubmit}>
            {isLoading ? <CustomSpinner /> : 'CONFIRMAR'}
          </button>
        </div>
      </div>
    </Modal>
  );
}
