import Modal from '@mui/material/Modal';

import { RenderConditional } from '@/components/RenderConditional';
import { CustomSpinner } from '@/components/Spinner';
import './styles.css';

interface Props {
  open: boolean;
  title: string;
  isLoading: boolean;
  description?: string;
  onClose: () => void;
  onSubmit: () => void;
  type: 'customer' | 'department' | 'banner';
}
export function ConfirmDeleteModal({
  open,
  title,
  description,
  isLoading,
  type,
  onClose,
  onSubmit
}: Props) {
  return (
    <Modal open={open} onClose={onClose}>
      <div className="confirm-delete-modal-container">
        <p>
          Confirma <span>{title}</span>
        </p>

        <RenderConditional conditional={type === 'customer'}>
          <p>{description}</p>
        </RenderConditional>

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
