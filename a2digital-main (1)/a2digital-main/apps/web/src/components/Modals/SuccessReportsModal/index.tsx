import { dateFormatted } from '@/utils';
import { Modal } from '@mui/material';
import React from 'react';
import './styles.css';

type SuccessReportsModalProps = {
  open: boolean;
  onClose: () => void;
};

export function SuccessReportsModal({ open, onClose }: SuccessReportsModalProps) {
  return (
    <Modal open={open} onClose={onClose}>
      <div className="confirm-delete-modal-container">
        <p className="success-reports-modal-message">
          O envio recorrente do relatório selecionado foi cancelado em{' '}
          <span>{dateFormatted(new Date())}</span>
        </p>

        <button onClick={onClose}>Fechar</button>
      </div>
    </Modal>
  );
}
