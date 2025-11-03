import Modal from '@mui/material/Modal';
import './styles.css';
import { BackIcon } from '@/components/Icon/Icons';
import * as Icons from '@/components/Icon/Icons';
import { CustomSpinner } from '@/components/Spinner';
import { useState } from 'react';

interface Props {
  open: boolean;
  isLoading: boolean;
  onClose: () => void;
  onSubmit: (form: { name: string; email: string; role: string; message: string }) => void;
}

export function ShareProjectModal({ isLoading, onClose, onSubmit, open }: Props) {
  const [form, setForm] = useState({ name: '', email: '', role: 'OWNER', message: '' });

  function disabled() {
    return !form.name || !form.email;
  }

  const handleShareProjectSubmit = () => {
    onSubmit(form);
    setTimeout(() => {
      setForm({ name: '', email: '', role: 'OWNER', message: '' });
    }, 5000);
  };

  return (
    <Modal open={open} onClose={onClose}>
      <div className="share-project-modal-container">
        <div className="share-project-modal-header">
          <BackIcon style={{ cursor: 'pointer' }} onClick={onClose} />
          <h2>Compartilhar projeto</h2>
        </div>
        <p className="share-project-modal-description">
          Digite o e-mail para convidar como proprietário ou visitanate
        </p>
        <div className="share-input-form-field">
          <label htmlFor="user-name">Nome</label>
          <input
            type="text"
            id="user-name"
            value={form.name}
            autoComplete="off"
            disabled={isLoading}
            placeholder="Informe o nome"
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />
        </div>

        <div className="share-input-form-field" style={{ margin: '20px 0' }}>
          <label htmlFor="user-email">Email</label>
          <input
            type="text"
            id="user-email"
            autoComplete="off"
            value={form.email}
            disabled={isLoading}
            placeholder="Digite o e-mail "
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />
        </div>

        <div className="share-input-form-field-checkbox">
          <div onClick={() => setForm({ ...form, role: 'OWNER' })}>
            {form.role === 'OWNER' ? <Icons.CheckBoxOnIcon /> : <Icons.CheckBoxOffIcon />}
            <span>PROPRIETÁRIO</span>
          </div>

          <div onClick={() => setForm({ ...form, role: 'VISITOR' })}>
            {form.role === 'VISITOR' ? <Icons.CheckBoxOnIcon /> : <Icons.CheckBoxOffIcon />}
            <span>VISITANTE</span>
          </div>
        </div>

        <div className="share-input-form-field" style={{ margin: '20px 0' }}>
          <label htmlFor="user-message">Mensagem</label>
          <textarea
            rows={3}
            id="user-message"
            autoComplete="off"
            value={form.message}
            disabled={isLoading}
            placeholder="Adicionar uma mensagem"
            onChange={(event) => setForm({ ...form, message: event.target.value })}
          />
        </div>
        <div className="share-project-modal-footer">
          <button disabled={disabled() || isLoading} onClick={handleShareProjectSubmit}>
            {isLoading ? <CustomSpinner /> : 'Compartilhar'}
          </button>
        </div>
      </div>
    </Modal>
  );
}
