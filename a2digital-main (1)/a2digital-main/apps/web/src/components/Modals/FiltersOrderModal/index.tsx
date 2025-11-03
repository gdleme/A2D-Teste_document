import { BackIcon } from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { Modal } from '@mui/material';
import './styles.css';
import { RenderConditional } from '@/components/RenderConditional';
import { useCities, useCountries, useStates } from '@/hooks/useAddress';
import { useCompanies } from '@/hooks/useCompany';
import {
  usePaymentMethods,
  useProjects,
  useProtocols,
  useSquads,
  useStatuses
} from '@/hooks/useProject';
import { useScopes } from '@/hooks/useScopes';
import { useTasks } from '@/hooks/useTasks';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { useState } from 'react';

interface IFilter {
  company: { id: string; name?: string };
  status: { id: string; name?: string };
  project: { id: string; name?: string };
  scope: { id: string; name?: string };
  task: { id: string; name?: string };
  protocol: { id: string; title?: string };
  paymentMethod: { id: string; title?: string };
  state: { id: string; name?: string };
  city: { id: string; name?: string };
  squad: { id: string; name?: string };
  date: Date | null;
}

interface Props {
  open: boolean;
  onClose: () => void;
  type?: 'FILTER' | 'VIEW';
  onSubmit: (data: IFilter) => void;
}

export function FiltersOrderModal({ onClose, open, onSubmit, type = 'FILTER' }: Props) {
  const [filters, setFilters] = useState<IFilter>({
    company: null as { id: string; name?: string },
    project: null as { id: string; title?: string },
    state: null as { id: string; name?: string },
    scope: null as { id: string; title?: string },
    task: null as { id: string; name?: string },
    city: null as { id: string; name?: string },
    protocol: null as { id: string; title?: string },
    paymentMethod: null as { id: string; title?: string },
    squad: null as { id: string; name?: string },
    status: null as { id: string; name?: string },
    date: null
  });

  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [city, setCity] = useState<{ id: string; name?: string }>(null);
  const [selectedState, setSelectedState] = useState<{ id: string; name?: string } | null>(null);

  const { statuses = [] } = useStatuses();
  const { companies = [] } = useCompanies();
  const { data: cities = [] } = useCities();
  const { squads = [] } = useSquads({ per: 99999 });
  const { tasks = [] } = useTasks({ per: 99999 });
  const { data: countries = [] } = useCountries();
  const { scopes = [] } = useScopes({ per: 99999 });
  const { protocols = [] } = useProtocols({ per: 99999 });
  const { paymentMethods = [] } = usePaymentMethods({ per: 99999 });
  const { projects = [] } = useProjects({});
  const { data: states = [] } = useStates(
    countries.find((country) => country.name === 'BRASIL')?.id
  );

  const orderByName = (a: any, b: any) => a.name.localeCompare(b.name);
  const orderByTitle = (a: any, b: any) => a.title.localeCompare(b.title);

  function handleSubmit() {
    onClose();

    onSubmit(filters);

    setFilters({
      company: null as { id: string; name?: string },
      project: null as { id: string; title?: string },
      state: null as { id: string; name?: string },
      scope: null as { id: string; title?: string },
      task: null as { id: string; name?: string },
      city: null as { id: string; name?: string },
      protocol: null as { id: string; title?: string },
      paymentMethod: null as { id: string; title?: string },
      squad: null as { id: string; name?: string },
      status: null as { id: string; name?: string },
      date: null
    });
    setCity(null);
    setSelectedState(null);
  }

  return (
    <Modal open={open} onClose={onClose}>
      <div className="filters-orders-modal-container">
        <div className="flex flex-col bg-white p-4 rounded-xl mb-3">
          <div className="filters-orders-modal-header">
            <BackIcon onClick={onClose} />
            <h1>Filtro avançado</h1>
          </div>

          <p>Selecione os filtros desejados para avançar</p>
        </div>

        <div className="filters-orders-modal-groups-autocomplete">
          <div className="filters-orders-modal-autocomplete-container">
            <Autocomplete
              value={filters.company}
              placeholder="Fonte pagadora"
              options={companies.sort(orderByName)}
              onChange={(value) => setFilters({ ...filters, company: value })}
            />
          </div>
          <div className="filters-orders-modal-autocomplete-container">
            <Autocomplete
              placeholder="Projeto"
              value={filters.project}
              options={projects.sort(orderByTitle)}
              onChange={(value) => setFilters({ ...filters, project: value })}
            />
          </div>
          {/* <div className="filters-orders-modal-autocomplete-container">
            <Autocomplete placeholder="Data de compra" onChange={() => {}} options={[]} />
          </div> */}
          <div className="filters-orders-modal-autocomplete-container">
            <Autocomplete
              placeholder="Estado"
              value={selectedState}
              options={states.sort(orderByName)}
              onChange={(value) => {
                setSelectedState(value);
                setFilters({ ...filters, state: value });
              }}
            />
          </div>
        </div>

        <div className="filters-orders-modal-groups-autocomplete" style={{ marginTop: 18 }}>
          <div className="filters-orders-modal-autocomplete-container">
            <Autocomplete
              placeholder="Pacote"
              value={filters.scope}
              options={scopes.sort(orderByTitle)}
              onChange={(value) => setFilters({ ...filters, scope: value })}
            />
          </div>
          <div className="filters-orders-modal-autocomplete-container">
            <Autocomplete
              value={filters.task}
              placeholder="Serviço"
              options={tasks.sort(orderByTitle)}
              onChange={(value) => setFilters({ ...filters, task: value })}
            />
          </div>
          {/* <div className="filters-orders-modal-autocomplete-container">
            <Autocomplete placeholder="Operador" onChange={() => {}} options={[]} />
          </div> */}
          <div className="filters-orders-modal-autocomplete-container">
            <Autocomplete
              value={city}
              onChange={(value) => {
                setCity(value);
                setFilters({ ...filters, city: value });
              }}
              placeholder="Municipio"
              options={cities
                .filter((city) => city.state.id === selectedState?.id)
                .sort(orderByName)}
            />
          </div>
        </div>

        <div className="filters-orders-modal-groups-autocomplete" style={{ margin: '18px 0' }}>
          {/* <div className="filters-orders-modal-autocomplete-container">
            <Autocomplete placeholder="Status Faturamento" onChange={() => {}} options={[]} />
          </div> */}
          {/* <div className="filters-orders-modal-autocomplete-container">
            <Autocomplete placeholder="Boleto" onChange={() => {}} options={[]} />
          </div> */}
          <div className="filters-orders-modal-autocomplete-container">
            <Autocomplete
              value={filters.squad}
              onChange={(value) => setFilters({ ...filters, squad: value })}
              placeholder="Squad / Lider"
              options={squads
                .map((item) => ({
                  id: item.id,
                  name: item.name + ' / ' + item.leader
                }))
                .sort(orderByName)}
            />
          </div>
          <div className="filters-orders-modal-autocomplete-container">
            <Autocomplete
              value={filters.protocol}
              placeholder="Nr° Protocolo"
              onChange={(value) => setFilters({ ...filters, protocol: value })}
              options={protocols
                .map((item) => ({ id: item.id, title: item.code }))
                .sort(orderByTitle)}
            />
          </div>

          <div className="filters-orders-modal-autocomplete-container">
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label={datePickerOpen || filters?.date ? '' : 'Data de compra'}
                slotProps={{
                  textField: {
                    onFocus: () => setDatePickerOpen(true),
                    onBlur: () => setDatePickerOpen(false)
                  }
                }}
                format="DD/MM/YYYY"
                className="filters-orders-modal-date-picker"
                onChange={(value) => setFilters({ ...filters, date: value as Date })}
              />
            </LocalizationProvider>
          </div>
        </div>

        <div className="filters-orders-modal-groups-autocomplete">
          {/* <div className="filters-orders-modal-autocomplete-container">
            <Autocomplete placeholder="Pagamento" onChange={() => {}} options={[]} />
          </div> */}
          <div className="filters-orders-modal-autocomplete-container">
            <Autocomplete
              sortable={true}
              options={statuses}
              placeholder="Status"
              value={filters.status}
              onChange={(value) => setFilters({ ...filters, status: value })}
            />
          </div>
          <div className="filters-orders-modal-autocomplete-container">
            <Autocomplete
              value={filters.paymentMethod}
              placeholder="Forma de pagamento"
              options={paymentMethods.sort(orderByTitle)}
              onChange={(value) => setFilters({ ...filters, paymentMethod: value })}
            />
          </div>

          <div className="filters-orders-modal-autocomplete-container">
            <RenderConditional conditional={type === 'FILTER'}>
              <button className="filters-orders-modal-button" onClick={handleSubmit}>
                Filtrar
              </button>
            </RenderConditional>
          </div>
        </div>
      </div>
    </Modal>
  );
}
