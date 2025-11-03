import { BackIcon, CheckBoxOffIcon, CheckBoxOnIcon } from '@/components/Icon/Icons';
import { AutocompleteChip } from '@/components/Inputs/AutocompleteChip';
import { Modal } from '@mui/material';
import './styles.css';
import { RenderConditional } from '@/components/RenderConditional';
import { CustomSpinner } from '@/components/Spinner';
import { dateFormattedForBackend } from '@/utils';
import { useState } from 'react';

interface Props {
  open: boolean;
  isLoading?: boolean;
  onClose: () => void;
  type?: 'create' | 'update';
  onSubmit: (data: any) => void;
}

interface IScheduling {
  HOUR: string;
  END_DATE?: string;
  START_DATE: string;
  WEEKDAYS: string[];
  DAY_OF_MONTH: string;
  MONTH_INTERVAL: string;
  RECURRING: 'DAILY' | 'BUSINESS_DAYS' | 'WEEKLY' | 'MONTHLY' | 'YEARLY';
}

export function ProgramReportOrderModal({
  onClose,
  onSubmit,
  open,
  type = 'create',
  isLoading = false
}: Props) {
  const [emails, setEmails] = useState([]);
  const [message, setMessage] = useState('');
  const [reportName, setReportName] = useState('');
  const [scheduling, setScheduling] = useState({
    HOUR: '',
    WEEKDAYS: [],
    RECURRING: 'DAILY',
    MONTH_INTERVAL: '',
    DAY_OF_MONTH: ''
  } as IScheduling);

  const formatHourInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 4);

    let hh = digits.slice(0, 2);
    let mm = digits.slice(2, 4);

    if (hh.length === 2) {
      const numH = Number.parseInt(hh, 10);
      if (Number.isFinite(numH) && numH > 23) {
        hh = hh[0];
      }
    }

    if (mm.length === 2) {
      const numM = Number.parseInt(mm, 10);
      if (Number.isFinite(numM) && numM > 59) {
        mm = mm[0];
      }
    }

    return mm.length > 0 ? `${hh}:${mm}` : hh;
  };

  const handleBlur = () => {
    const v = scheduling.HOUR;
    const digits = v.replace(/\D/g, '');
    if (digits.length === 3) {
      const hh = digits.slice(0, 1).padStart(2, '0');
      const mm = digits.slice(1, 3);
      setScheduling((prev) => ({ ...prev, HOUR: `${hh}:${mm}` }));
      return;
    }
    if (digits.length === 2) {
      setScheduling((prev) => ({ ...prev, HOUR: `${digits.padStart(2, '0')}:00` }));
      return;
    }
  };

  const handleWeekday = (week: string) => {
    if (scheduling.WEEKDAYS.includes(week)) {
      setScheduling((prev) => ({
        ...prev,
        START_DATE: '',
        DAY_OF_MONTH: '',
        MONTH_INTERVAL: '',
        RECURRING: 'WEEKLY',
        WEEKDAYS: prev.WEEKDAYS.filter((weekday) => weekday !== week)
      }));
    } else {
      setScheduling((prev) => ({
        ...prev,
        START_DATE: '',
        DAY_OF_MONTH: '',
        MONTH_INTERVAL: '',
        RECURRING: 'WEEKLY',
        WEEKDAYS: [...prev.WEEKDAYS, week]
      }));
    }
  };

  const handleChangeRecurring = (
    value: 'DAILY' | 'BUSINESS_DAYS' | 'WEEKLY' | 'MONTHLY' | 'YEARLY'
  ) => {
    switch (value) {
      case 'DAILY':
        setScheduling((prev) => ({
          WEEKDAYS: [],
          HOUR: prev.HOUR,
          DAY_OF_MONTH: '',
          MONTH_INTERVAL: '',
          RECURRING: 'DAILY',
          START_DATE: ''
        }));
        break;
      case 'BUSINESS_DAYS':
        setScheduling((prev) => ({
          WEEKDAYS: [],
          HOUR: prev.HOUR,
          DAY_OF_MONTH: '',
          MONTH_INTERVAL: '',
          RECURRING: 'BUSINESS_DAYS',
          START_DATE: ''
        }));
        break;
      case 'WEEKLY':
        setScheduling((prev) => ({
          ...prev,
          START_DATE: '',
          DAY_OF_MONTH: '',
          MONTH_INTERVAL: '',
          RECURRING: 'WEEKLY'
        }));
        break;
      case 'MONTHLY':
        setScheduling((prev) => ({
          ...prev,
          RECURRING: 'MONTHLY',
          WEEKDAYS: [],
          START_DATE: ''
        }));
        break;
      case 'YEARLY':
        setScheduling((prev) => ({
          ...prev,
          WEEKDAYS: [],
          DAY_OF_MONTH: '',
          MONTH_INTERVAL: '',
          RECURRING: 'YEARLY'
        }));
        break;
      default:
        break;
    }
  };

  const handleChangeDayOfMonth = (e: React.ChangeEvent<HTMLInputElement>) => {
    const onlyNums = e.target.value.replace(/\D/g, '');

    const day = onlyNums === '' ? '' : Number(onlyNums);

    setScheduling((prev) => ({
      ...prev,
      WEEKDAYS: [],
      RECURRING: 'MONTHLY',
      DAY_OF_MONTH: day.toString()
    }));
  };

  const handleChangeYear = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    value = value.replace(/\D/g, '');

    value = value.slice(0, 8);
    let day = '';
    let month = '';
    let year = '';

    if (value.length >= 1) {
      day = value.slice(0, 2);
      if (Number(day) > 31) day = '31';
    }
    if (value.length >= 3) {
      month = value.slice(2, 4);
      if (Number(month) > 12) month = '12';
    }

    if (value.length >= 5) {
      year = value.slice(4);
    }

    let formatted = day;
    if (month) formatted += `/${month}`;
    if (year) formatted += `/${year}`;

    setScheduling((prev) => ({
      ...prev,
      WEEKDAYS: [],
      DAY_OF_MONTH: '',
      MONTH_INTERVAL: '',
      RECURRING: 'YEARLY',
      START_DATE: formatted
    }));
  };

  const handleChangeEndDate = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    value = value.replace(/\D/g, '');

    value = value.slice(0, 8);
    let day = '';
    let month = '';
    let year = '';

    if (value.length >= 1) {
      day = value.slice(0, 2);
      if (Number(day) > 31) day = '31';
    }
    if (value.length >= 3) {
      month = value.slice(2, 4);
      if (Number(month) > 12) month = '12';
    }

    if (value.length >= 5) {
      year = value.slice(4);
    }

    let formatted = day;
    if (month) formatted += `/${month}`;
    if (year) formatted += `/${year}`;

    setScheduling((prev) => ({ ...prev, END_DATE: formatted }));
  };

  const formateDate = (value: Date, hour = 'T00:00:00.000Z') => {
    return value.toISOString().split('T')[0] + hour;
  };

  function handleSubmit() {
    const data = {
      message,
      emails,
      scheduling: {
        ...scheduling,
        NAME: reportName,
        END_DATE: scheduling.END_DATE
          ? formateDate(dateFormattedForBackend(scheduling.END_DATE), 'T03:00:00.000Z')
          : scheduling.END_DATE,
        WEEKDAYS:
          scheduling.RECURRING === 'BUSINESS_DAYS'
            ? ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY']
            : scheduling.WEEKDAYS,
        RECURRING: scheduling.RECURRING === 'BUSINESS_DAYS' ? 'WEEKLY' : scheduling.RECURRING,
        DAY_OF_MONTH: scheduling.DAY_OF_MONTH
          ? Number(scheduling.DAY_OF_MONTH)
          : scheduling.DAY_OF_MONTH,
        MONTH_INTERVAL: scheduling.MONTH_INTERVAL
          ? Number(scheduling.MONTH_INTERVAL)
          : scheduling.MONTH_INTERVAL,
        START_DATE: formateDate(
          scheduling.RECURRING === 'YEARLY'
            ? dateFormattedForBackend(scheduling.START_DATE)
            : new Date()
        )
      }
    };

    onSubmit(data);

    setScheduling({
      HOUR: '',
      WEEKDAYS: [],
      RECURRING: 'DAILY',
      MONTH_INTERVAL: '',
      DAY_OF_MONTH: '',
      START_DATE: ''
    });
    setEmails([]);
    setMessage('');
    setReportName('');
  }

  function disabled() {
    let disabled = false;

    if (scheduling.RECURRING === 'WEEKLY') {
      if (scheduling.WEEKDAYS.length === 0) disabled = true;
    }

    if (scheduling.RECURRING === 'MONTHLY') {
      if (scheduling.DAY_OF_MONTH === '') disabled = true;
      if (scheduling.MONTH_INTERVAL === '') disabled = true;
    }

    if (scheduling.RECURRING === 'YEARLY') {
      if (scheduling.START_DATE === '') disabled = true;
    }

    if (scheduling.HOUR.length !== 5) disabled = true;

    if (emails.length === 0) disabled = true;

    if (reportName.length === 0) disabled = true;

    return disabled;
  }

  return (
    <Modal open={open} onClose={onClose}>
      <div className="program-report-order-modal-container">
        <div className="flex flex-col bg-white p-4 rounded-xl">
          <div className="program-report-order-modal-header">
            <BackIcon onClick={onClose} />
            <h1>Programar relatório</h1>
          </div>

          <p className="program-report-order-modal-description">
            Selecione as pessoas que desejar para programar o envio do relatório
          </p>
        </div>

        <div className="flex flex-col bg-white mt-2 p-4 rounded-xl">
          <h2 className="mb-2">Recorrência</h2>
          <div className="program-report-order-modal-forms">
            <div>
              <div
                onClick={() => handleChangeRecurring('DAILY')}
                className="program-report-order-modal-flex cursor-pointer"
              >
                {scheduling.RECURRING === 'DAILY' ? <CheckBoxOnIcon /> : <CheckBoxOffIcon />}
                <p className="program-report-order-modal-bold">Evento diário</p>
              </div>

              <div
                onClick={() => handleChangeRecurring('BUSINESS_DAYS')}
                className="program-report-order-modal-flex cursor-pointer"
              >
                {scheduling.RECURRING === 'BUSINESS_DAYS' ? (
                  <CheckBoxOnIcon />
                ) : (
                  <CheckBoxOffIcon />
                )}
                <p className="program-report-order-modal-normal">Repetir todos os dias úteis</p>
              </div>

              <input
                type="text"
                maxLength={5}
                placeholder="HH:MM"
                onBlur={handleBlur}
                style={{ marginTop: 14 }}
                onChange={(e) => setScheduling((prev) => ({ ...prev, HOUR: formatHourInput(e) }))}
                value={
                  ['DAILY', 'BUSINESS_DAYS'].includes(scheduling.RECURRING) ? scheduling.HOUR : ''
                }
              />
            </div>

            <div className="ml-4">
              <div
                onClick={() => setScheduling((prev) => ({ ...prev, RECURRING: 'WEEKLY' }))}
                className="program-report-order-modal-flex cursor-pointer"
              >
                {scheduling.RECURRING === 'WEEKLY' ? <CheckBoxOnIcon /> : <CheckBoxOffIcon />}
                <p className="program-report-order-modal-bold">Evento Semanal</p>
              </div>

              <div
                onClick={() => handleWeekday('MONDAY')}
                className="program-report-order-modal-flex cursor-pointer"
              >
                {scheduling.WEEKDAYS.includes('MONDAY') ? <CheckBoxOnIcon /> : <CheckBoxOffIcon />}
                <p className="program-report-order-modal-normal">Segunda-Feira</p>
              </div>

              <div
                onClick={() => handleWeekday('TUESDAY')}
                className="program-report-order-modal-flex cursor-pointer"
              >
                {scheduling.WEEKDAYS.includes('TUESDAY') ? <CheckBoxOnIcon /> : <CheckBoxOffIcon />}
                <p className="program-report-order-modal-normal">Terça-Feira</p>
              </div>

              <div
                onClick={() => handleWeekday('WEDNESDAY')}
                className="program-report-order-modal-flex cursor-pointer"
              >
                {scheduling.WEEKDAYS.includes('WEDNESDAY') ? (
                  <CheckBoxOnIcon />
                ) : (
                  <CheckBoxOffIcon />
                )}
                <p className="program-report-order-modal-normal">Quarta-Feira</p>
              </div>

              <div
                onClick={() => handleWeekday('THURSDAY')}
                className="program-report-order-modal-flex cursor-pointer"
              >
                {scheduling.WEEKDAYS.includes('THURSDAY') ? (
                  <CheckBoxOnIcon />
                ) : (
                  <CheckBoxOffIcon />
                )}
                <p className="program-report-order-modal-normal">Quinta-Feira</p>
              </div>

              <div
                onClick={() => handleWeekday('FRIDAY')}
                className="program-report-order-modal-flex cursor-pointer"
              >
                {scheduling.WEEKDAYS.includes('FRIDAY') ? <CheckBoxOnIcon /> : <CheckBoxOffIcon />}{' '}
                <p className="program-report-order-modal-normal">Sexta-Feira</p>
              </div>

              <div
                onClick={() => handleWeekday('SATURDAY')}
                className="program-report-order-modal-flex cursor-pointer"
              >
                {scheduling.WEEKDAYS.includes('SATURDAY') ? (
                  <CheckBoxOnIcon />
                ) : (
                  <CheckBoxOffIcon />
                )}{' '}
                <p className="program-report-order-modal-normal">Sábado</p>
              </div>

              <div
                onClick={() => handleWeekday('SUNDAY')}
                className="program-report-order-modal-flex cursor-pointer"
              >
                {scheduling.WEEKDAYS.includes('SUNDAY') ? <CheckBoxOnIcon /> : <CheckBoxOffIcon />}{' '}
                <p className="program-report-order-modal-normal">Domingo</p>
              </div>

              <input
                type="text"
                maxLength={5}
                placeholder="HH:MM"
                style={{ marginTop: 14 }}
                value={scheduling.RECURRING === 'WEEKLY' ? scheduling.HOUR : ''}
                onChange={(e) => setScheduling((prev) => ({ ...prev, HOUR: formatHourInput(e) }))}
              />
            </div>

            <div>
              <div
                onClick={() => handleChangeRecurring('MONTHLY')}
                className="program-report-order-modal-flex cursor-pointer"
              >
                {scheduling.RECURRING === 'MONTHLY' ? <CheckBoxOnIcon /> : <CheckBoxOffIcon />}{' '}
                <p className="program-report-order-modal-bold">Evento Mensal</p>
              </div>

              <div className="program-report-order-modal-flex" style={{ marginTop: 22 }}>
                <input
                  placeholder="Dia"
                  maxLength={2}
                  style={{ width: 20 }}
                  value={scheduling.DAY_OF_MONTH}
                  onChange={(e) => handleChangeDayOfMonth(e)}
                />
                <span className="program-report-order-modal-detail">A cada</span>{' '}
                <input
                  maxLength={2}
                  style={{ width: 60 }}
                  placeholder="Intervalo"
                  value={scheduling.MONTH_INTERVAL}
                  onChange={(e) =>
                    setScheduling((prev) => ({
                      ...prev,
                      WEEKDAYS: [],
                      RECURRING: 'MONTHLY',
                      MONTH_INTERVAL: e.target.value.replace(/\D/g, '')
                    }))
                  }
                />
              </div>

              <input
                type="text"
                maxLength={5}
                placeholder="HH:MM"
                style={{ marginTop: 14, width: 162 }}
                value={scheduling.RECURRING === 'MONTHLY' ? scheduling.HOUR : ''}
                onChange={(e) => setScheduling((prev) => ({ ...prev, HOUR: formatHourInput(e) }))}
              />
            </div>

            <div className="ml-4">
              <div
                onClick={() => handleChangeRecurring('YEARLY')}
                className="program-report-order-modal-flex cursor-pointer"
              >
                {scheduling.RECURRING === 'YEARLY' ? <CheckBoxOnIcon /> : <CheckBoxOffIcon />}{' '}
                <p className="program-report-order-modal-bold">Evento Anual</p>
              </div>

              <input
                placeholder="dd/mm/aaaa"
                style={{ marginTop: 14, width: 130 }}
                onChange={(e) => handleChangeYear(e)}
                value={scheduling.RECURRING === 'YEARLY' ? scheduling.START_DATE : ''}
              />

              <input
                type="text"
                maxLength={5}
                placeholder="HH:MM"
                style={{ marginTop: 22, width: 130 }}
                value={scheduling.RECURRING === 'YEARLY' ? scheduling.HOUR : ''}
                onChange={(e) => setScheduling((prev) => ({ ...prev, HOUR: formatHourInput(e) }))}
              />
            </div>
          </div>
        </div>
        <RenderConditional conditional={type === 'create'}>
          <div className="mt-2" />
          <AutocompleteChip
            value={emails}
            onChange={(value) => setEmails(value)}
            placeholder="Digite o e-mail e pressione enter"
          />

          <input
            type="text"
            className="my-2"
            value={reportName}
            placeholder="Nome do relatório"
            onChange={(e) => setReportName(e.target.value)}
          />

          <textarea
            rows={5}
            value={message}
            placeholder="Adicionar uma mensagem"
            onChange={(e) => setMessage(e.target.value)}
          />

          <div className="program-report-order-modal-footer">
            <span>Encerrar</span>
            <input
              placeholder="dd/mm/aaaa"
              value={scheduling.END_DATE}
              onChange={handleChangeEndDate}
            />
            <button onClick={handleSubmit} disabled={disabled() || isLoading}>
              {isLoading ? <CustomSpinner /> : 'Programar envio'}
            </button>
          </div>
        </RenderConditional>
      </div>
    </Modal>
  );
}
