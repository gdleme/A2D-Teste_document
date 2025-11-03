import { CustomSpinner } from '@/components/Spinner';
import { Modal } from '@mui/material';
import './styles.css';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export function ConfirmDeleteReportModal({ open, onClose, onSubmit, isLoading }: Props) {
  return (
    <Modal open={open} onClose={onClose}>
      <div className="order-confirm-delete-modal-container">
        <div className="mt-4 order-confirm-delete-modal-content">
          <h3>Tem certeza de que deseja cancelar o envio recorrente deste relatório?</h3>
          <p>Esta ação interromperá todos os envios futuros programados.</p>
        </div>
        <div className="button-groups mb-1">
          <button onClick={onClose}>Fechar</button>
          <button onClick={onSubmit}>
            {isLoading ? <CustomSpinner /> : 'Confirmar Cancelamento'}
          </button>
        </div>
      </div>
    </Modal>
  );
}
