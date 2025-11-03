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
import { useUser } from '@/hooks/useUser';

interface Props {
  open: boolean;
  onClose: () => void;
  data: Record<string, any>;
}

export function ViewFiltersOrderModal({ onClose, open, data }: Props) {
  const { user } = useUser();
  const { statuses = [] } = useStatuses();
  const { data: cities = [] } = useCities();
  const { data: countries = [] } = useCountries();
  const { tasks = [] } = useTasks({ per: 99999, taskIds: data?.taskIds || [] });
  const { scopes = [] } = useScopes({ per: 99999, scopeIds: data?.scopeIds || [] });
  const { squads = [] } = useSquads({ per: 99999, squadIds: data?.squadIds || [] });
  const { projects = [] } = useProjects({ projectIds: data?.projectIds || [], per: 99999 });
  const { protocols = [] } = useProtocols({ per: 99999, protocolIds: data?.protocolIds || [] });
  const { companies = [] } = useCompanies({
    companyIds: data?.companyIds || [],
    enabled: user?.type === 'A2'
  });
  const { paymentMethods = [] } = usePaymentMethods({
    per: 99999,
    paymentMethodIds: data?.paymentMethodIds || []
  });
  const { data: states = [] } = useStates(
    countries.find((country) => country.name === 'BRASIL')?.id
  );

  return (
    <Modal open={open} onClose={onClose}>
      <div className="filters-orders-modal-container">
        <div className="flex flex-col bg-white p-4 rounded-xl mb-3">
          <div className="filters-orders-modal-header">
            <BackIcon onClick={onClose} />
            <h1>Filtros Aplicados</h1>
          </div>

          <p>
            Filtros utilizados na geração do relatório enviado, conforme definidos na tela de resumo
            do projeto.
          </p>
        </div>

        <div className="filters-orders-modal-groups-autocomplete">
          <RenderConditional conditional={data?.companyIds?.length > 0 && user?.type === 'A2'}>
            <div className="filters-orders-modal-autocomplete-container">
              <Autocomplete
                sortable={true}
                options={companies}
                onChange={() => {}}
                placeholder="Fonte pagadora"
              />
            </div>
          </RenderConditional>

          <RenderConditional conditional={data?.projectIds?.length > 0}>
            <div className="filters-orders-modal-autocomplete-container">
              <Autocomplete
                sortable={true}
                options={projects}
                placeholder="Projeto"
                onChange={() => {}}
              />
            </div>
          </RenderConditional>

          <RenderConditional conditional={false}>
            <div className="filters-orders-modal-autocomplete-container">
              <Autocomplete placeholder="Data de compra" onChange={() => {}} options={[]} />
            </div>
          </RenderConditional>

          <RenderConditional conditional={data?.states?.length > 0}>
            <div className="filters-orders-modal-autocomplete-container">
              <Autocomplete
                sortable={true}
                onChange={() => {}}
                placeholder="Estado"
                options={states.filter((item) => data?.states?.includes(item.id))}
              />
            </div>
          </RenderConditional>
        </div>

        <div className="filters-orders-modal-groups-autocomplete" style={{ marginTop: 18 }}>
          <RenderConditional conditional={data?.scopeIds?.length > 0}>
            <div className="filters-orders-modal-autocomplete-container">
              <Autocomplete
                options={scopes}
                sortable={true}
                onChange={() => {}}
                placeholder="Pacote"
              />
            </div>
          </RenderConditional>

          <RenderConditional conditional={data?.taskIds?.length > 0}>
            <div className="filters-orders-modal-autocomplete-container">
              <Autocomplete
                sortable={true}
                options={tasks}
                placeholder="Serviço"
                onChange={() => {}}
              />
            </div>
          </RenderConditional>
          <RenderConditional conditional={false}>
            <div className="filters-orders-modal-autocomplete-container">
              <Autocomplete placeholder="Operador" onChange={() => {}} options={[]} />
            </div>
          </RenderConditional>
          <RenderConditional conditional={data?.cities?.length > 0}>
            <div className="filters-orders-modal-autocomplete-container">
              <Autocomplete
                onChange={() => {}}
                placeholder="Municipio"
                options={cities.filter((item) => data?.cities.includes(item.id))}
              />
            </div>
          </RenderConditional>
        </div>

        <div className="filters-orders-modal-groups-autocomplete" style={{ margin: '18px 0' }}>
          <RenderConditional conditional={false}>
            <div className="filters-orders-modal-autocomplete-container">
              <Autocomplete placeholder="Status Faturamento" onChange={() => {}} options={[]} />
            </div>
          </RenderConditional>

          <RenderConditional conditional={false}>
            <div className="filters-orders-modal-autocomplete-container">
              <Autocomplete placeholder="Boleto" onChange={() => {}} options={[]} />
            </div>
          </RenderConditional>

          <RenderConditional conditional={data?.squadIds?.length > 0}>
            <div className="filters-orders-modal-autocomplete-container">
              <Autocomplete
                sortable={true}
                onChange={() => {}}
                placeholder="Squad / Lider"
                options={squads.map((item) => ({
                  id: item.id,
                  name: item.name + ' / ' + item.leader
                }))}
              />
            </div>
          </RenderConditional>

          <RenderConditional conditional={data?.protocolIds?.length > 0}>
            <div className="filters-orders-modal-autocomplete-container">
              <Autocomplete
                sortable={true}
                onChange={() => {}}
                placeholder="Nr° Protocolo"
                options={protocols.map((item) => ({ id: item.id, title: item.code }))}
              />
            </div>
          </RenderConditional>
        </div>

        <div className="filters-orders-modal-groups-autocomplete">
          <RenderConditional conditional={false}>
            <div className="filters-orders-modal-autocomplete-container">
              <Autocomplete placeholder="Pagamento" onChange={() => {}} options={[]} />
            </div>
          </RenderConditional>

          <RenderConditional conditional={data?.statusIds?.length > 0}>
            <div className="filters-orders-modal-autocomplete-container">
              <Autocomplete
                sortable={true}
                onChange={() => {}}
                placeholder="Status"
                options={statuses.filter((item) => data?.statuses?.includes(item.id))}
              />
            </div>
          </RenderConditional>

          <RenderConditional conditional={data?.paymentMethodIds?.length > 0}>
            <div className="filters-orders-modal-autocomplete-container">
              <Autocomplete
                sortable={true}
                onChange={() => {}}
                options={paymentMethods}
                placeholder="Forma de pagamento"
              />
            </div>
          </RenderConditional>
        </div>
      </div>
    </Modal>
  );
}
