import { DndContext, PointerSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Check } from '@mui/icons-material';
import { usePathname } from 'next/navigation';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';

import { RenderConditional } from '@/components';
import { ArrowDownIcon, ArrowUpIcon, Settings2Icon, SettingsIcon } from '@/components/Icon/Icons';
import { NewCard } from '@/components/ui/ContainerLayout';

import { GraphicCard } from '../graphics/GraphicCard';
import './styles.css';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { ProgramReportOrderModal } from '@/components/Modals/ProgramReportOrderModal';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useCreateReport } from '@/hooks/useReports';
import { useUser } from '@/hooks/useUser';
import type { ProjectDashboard } from '@/schemas';
import { getCompaniesWithProjects } from '@/services';
import { endOfMonth, endOfYear, startOfMonth, startOfYear } from 'date-fns';
import { toast } from 'react-toastify';
import { filtersData } from './data';

function SortableItem({ id, children }: { id: string; children: React.ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    cursor: 'move'
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
}

interface Props {
  data: ProjectDashboard;
  filters: { startAt: string; endAt: string; serviceUF: string } | null;
  setFilters: React.Dispatch<
    React.SetStateAction<{ startAt: string; endAt: string; serviceUF: string } | null>
  >;
}

export function DashboardCustomerGraphics({ data, filters, setFilters }: Props) {
  const [items, setItems] = useState([]);
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const { md } = useMediaQuery();

  const [graphicsData, setGraphicsData] = useState<Record<string, any>[]>([]);
  const [selected, setSelected] = useState([
    'status-servicos',
    'servicos-periodo',
    'servicos-estados'
    // 'status-valores',
  ]);
  const pointerSensor = useSensor(PointerSensor, { activationConstraint: { distance: 5 } });

  const sensors = useSensors(pointerSensor);

  useEffect(() => {
    if (data) {
      setGraphicsData([
        {
          id: 'status-servicos',
          title: 'Status de serviços',
          defaultType: 'pizza',
          barData: [
            {
              name: 'A iniciar',
              value: data?.task_status?.open || 0
            },
            {
              name: 'Em andamento',
              value: data?.task_status?.in_progress || 0
            },
            {
              name: 'Aguardando cliente',
              value: data?.task_status?.waiting_for_customer || 0
            },
            {
              name: 'Indeferido',
              value: data?.task_status?.rejected || 0
            },
            {
              name: 'Concluído',
              value: data?.task_status?.completed || 0
            },
            {
              name: 'Suspenso',
              value: data?.task_status?.suspended || 0
            },
            {
              name: 'Cancelado',
              value: data?.task_status?.closed || 0
            }
          ],
          pizzaData: [
            {
              name: 'A iniciar',
              value: data?.task_status?.open_percentage || 0
            },
            {
              name: 'Em andamento',
              value: data?.task_status?.in_progress_percentage || 0
            },
            {
              name: 'Aguardando cliente',
              value: data?.task_status?.waiting_for_customer_percentage || 0
            },
            {
              name: 'Concluído',
              value: data?.task_status?.completed_percentage || 0
            },
            {
              name: 'Indeferido',
              value: data?.task_status?.rejected_percentage || 0
            },
            {
              name: 'Suspenso',
              value: data?.task_status?.suspended_percentage || 0
            },
            {
              name: 'Cancelado',
              value: data?.task_status?.closed_percentage || 0
            }
          ],
          lineData: [
            {
              name: 'A iniciar',
              value: data?.task_status?.open_percentage || 0
            },
            {
              name: 'Em andamento',
              value: data?.task_status?.in_progress_percentage || 0
            },
            {
              name: 'Aguardando cliente',
              value: data?.task_status?.waiting_for_customer_percentage || 0
            },
            {
              name: 'Concluído',
              value: data?.task_status?.completed_percentage || 0
            },
            {
              name: 'Indeferido',
              value: data?.task_status?.rejected_percentage || 0
            },
            {
              name: 'Suspenso',
              value: data?.task_status?.suspended_percentage || 0
            },
            {
              name: 'Cancelado',
              value: data?.task_status?.closed_percentage || 0
            }
          ]
        },
        {
          id: 'servicos-periodo',
          title: 'Serviços por período',
          defaultType: 'linhas',
          barData: [
            {
              name: 'A iniciar',
              value: data?.tasks_by_date?.open || 0
            },
            {
              name: 'Em andamento',
              value: data?.tasks_by_date?.in_progress || 0
            },
            {
              name: 'Aguardando cliente',
              value: data?.tasks_by_date?.waiting_for_customer || 0
            },
            {
              name: 'Concluído',
              value: data?.tasks_by_date?.completed || 0
            },
            {
              name: 'Suspenso',
              value: data?.tasks_by_date?.suspended || 0
            },
            {
              name: 'Cancelado',
              value: data?.tasks_by_date?.closed || 0
            },
            {
              name: 'Indeferido',
              value: data?.tasks_by_date?.rejected || 0
            }
          ],
          pizzaData: [
            {
              name: 'A iniciar',
              value: data?.tasks_by_date?.open_percentage || 0
            },
            {
              name: 'Em andamento',
              value: data?.tasks_by_date?.in_progress_percentage || 0
            },
            {
              name: 'Aguardando cliente',
              value: data?.tasks_by_date?.waiting_for_customer_percentage || 0
            },
            {
              name: 'Concluído',
              value: data?.tasks_by_date?.completed_percentage || 0
            },
            {
              name: 'Suspenso',
              value: data?.tasks_by_date?.suspended_percentage || 0
            },
            {
              name: 'Cancelado',
              value: data?.tasks_by_date?.closed_percentage || 0
            },
            {
              name: 'Indeferido',
              value: data?.tasks_by_date?.rejected_percentage || 0
            }
          ],
          lineData: [
            {
              name: 'A iniciar',
              value: data?.tasks_by_date?.open_percentage || 0
            },
            {
              name: 'Em andamento',
              value: data?.tasks_by_date?.in_progress_percentage || 0
            },
            {
              name: 'Aguardando cliente',
              value: data?.tasks_by_date?.waiting_for_customer_percentage || 0
            },
            {
              name: 'Concluído',
              value: data?.tasks_by_date?.completed_percentage || 0
            },
            {
              name: 'Suspenso',
              value: data?.tasks_by_date?.suspended_percentage || 0
            },
            {
              name: 'Cancelado',
              value: data?.tasks_by_date?.closed_percentage || 0
            },
            {
              name: 'Indeferido',
              value: data?.tasks_by_date?.rejected_percentage || 0
            }
          ]
        },
        {
          id: 'servicos-estados',
          title: 'Serviços por estados',
          defaultType: 'barras',
          barData: filters?.serviceUF
            ? [
                { name: 'A iniciar', value: data?.tasks_by_service_uf_status?.open || 0 },
                {
                  name: 'Em andamento',
                  value: data?.tasks_by_service_uf_status?.in_progress || 0
                },
                {
                  name: 'Aguardando cliente',
                  value: data?.tasks_by_service_uf_status?.waiting_for_customer || 0
                },
                {
                  name: 'Concluído',
                  value: data?.tasks_by_service_uf_status?.completed || 0
                },
                {
                  name: 'Suspenso',
                  value: data?.tasks_by_service_uf_status?.suspended || 0
                },

                {
                  name: 'Indeferido',
                  value: data?.tasks_by_service_uf_status?.rejected || 0
                },
                {
                  name: 'Cancelado',
                  value: data?.tasks_by_service_uf_status?.closed || 0
                }
              ]
            : filtersData.states.map((uf) => {
                const found = data?.tasks_by_service_uf?.find((item) => item.id === uf);
                return {
                  name: uf,
                  value: found ? found.value : 0
                };
              }),
          pizzaData: [],
          lineData: []
        }
      ]);
    }
  }, [data, filters?.serviceUF]);

  useEffect(() => {
    if (graphicsData.length > 0) {
      setItems(graphicsData.map((g) => g.id));
    }
  }, [graphicsData]);

  const path = usePathname();

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      setItems((prevItems) => {
        const oldIndex = prevItems.indexOf(active.id);
        const newIndex = prevItems.indexOf(over.id);
        return arrayMove(prevItems, oldIndex, newIndex);
      });
    }
  };

  const graphicsMap = Object.fromEntries(graphicsData.map((g) => [g.id, g]));

  function handleSelectOption(value: string) {
    const exists = selected.includes(value);

    if (exists) {
      if (selected.length === 1) return;

      const updated = selected.filter((item) => item !== value);
      setSelected(updated);
    } else {
      const updated = [...selected, value];
      setSelected(updated);
    }
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const isClickInside = ref.current?.contains(event.target as Node);

      if (!isClickInside) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const citiesMap = filtersData.states.map((s) => ({ id: s, name: s }));

  function handleChangeYear(value: { id: string; title: string }) {
    if (value) {
      const currentDate = filters?.startAt ? new Date(filters.startAt) : new Date();

      currentDate.setFullYear(Number.parseInt(value.id));

      const endAt = endOfYear(currentDate).toISOString();
      const startAt = startOfYear(currentDate).toISOString();

      setFilters((prev) => ({ ...prev, startAt, endAt }));
    } else {
      setFilters((prev) => ({ ...prev, startAt: '', endAt: '' }));
    }
  }

  function handleChangeMonth(value: { id: string; title: string }) {
    if (value) {
      const currentDate = filters?.startAt ? new Date(filters.startAt) : new Date();
      currentDate.setMonth(Number.parseInt(value.id) - 1);

      const endAt = endOfMonth(currentDate).toISOString();
      const startAt = startOfMonth(currentDate).toISOString();

      setFilters((prev) => ({ ...prev, startAt, endAt }));
    } else {
      setFilters((prev) => ({ ...prev, startAt: '', endAt: '' }));
    }
  }

  function handleChangePeriod(value: { id: string; title: string }) {
    if (value) {
      const currentYear = (filters?.startAt ? new Date(filters.startAt) : new Date()).getFullYear();

      const trimestreMap: Record<string, { start: number; end: number }> = {
        '1': { start: 0, end: 2 }, // Jan (0) a Mar (2)
        '2': { start: 3, end: 5 }, // Abr (3) a Jun (5)
        '3': { start: 6, end: 8 }, // Jul (6) a Set (8)
        '4': { start: 9, end: 11 } // Out (9) a Dez (11)
      };

      const trimestre = trimestreMap[value.id];

      const startAt = startOfMonth(new Date(currentYear, trimestre.start)).toISOString();
      const endAt = endOfMonth(new Date(currentYear, trimestre.end)).toISOString();

      setFilters((prev) => ({ ...prev, startAt, endAt }));
    } else {
      setFilters((prev) => ({ ...prev, startAt: '', endAt: '' }));
    }
  }

  const pathName = usePathname();
  const createReport = useCreateReport();

  const { user } = useUser();

  const [isLoadingCreateReport, setIsLoadingCreateReport] = useState(false);

  const handleCreateReport = async (data) => {
    setIsLoadingCreateReport(true);
    try {
      const companiesWithProjects = await getCompaniesWithProjects({ page: 1, per: 99999999 });

      createReport.mutateAsync(
        {
          emails: data.emails,
          message: data.message,
          filters: {
            companyIds: companiesWithProjects.companies_with_projects.map((company) => company.id),
            projectIds: companiesWithProjects.companies_with_projects.flatMap((company) =>
              company.projects.map((project) => project.id)
            ),
            taskIds: [],
            squadIds: [],
            states: [],
            scopeIds: [],
            protocolIds: [],
            cities: [],
            paymentMethodIds: []
          },
          scheduling: { ...data.scheduling, TYPE: 'PDF|DASHBOARD' }
        },
        {
          onSuccess: () => {
            toast.success('Relatório criado com sucesso!');
          },
          onError: () => {
            toast.error('Erro ao criar relatório.');
          }
        }
      );
      setShowReport(false);
    } finally {
      setIsLoadingCreateReport(false);
    }
  };

  return (
    <div style={{ position: 'relative' }}>
      <RenderConditional conditional={path.includes('dashboard')}>
        <h2 className="dashboard-customer-graphics-card-title">Projetos</h2>
      </RenderConditional>
      <NewCard className="dashboard-customer-graphics-container">
        <div className="dashboard-customer-graphics-select-container justify-end flex-wrap">
          <RenderConditional
            conditional={pathName.includes('dashboard') && user?.type === 'CUSTOMER'}
          >
            <button
              onClick={() => setShowReport(true)}
              className="dashboard-customer-graphics-button-reports"
            >
              Programar relatório
            </button>
          </RenderConditional>
          <div className="autocomplete-container-states">
            <Autocomplete
              options={citiesMap}
              placeholder="Filtro de estado"
              value={citiesMap.find((c) => c.id === filters?.serviceUF)}
              onChange={(value) => setFilters({ ...filters, serviceUF: value?.id })}
            />
          </div>

          <div className="autocomplete-container-years">
            <Autocomplete
              onChange={handleChangeYear}
              value={
                filters?.startAt
                  ? {
                      id: new Date(filters.startAt).getFullYear().toString(),
                      title: new Date(filters.startAt).getFullYear().toString()
                    }
                  : null
              }
              options={filtersData.years}
              placeholder="Ano"
            />
          </div>

          <div className="autocomplete-container-quarters">
            <Autocomplete
              placeholder="Trimestre"
              onChange={handleChangePeriod}
              options={filtersData.trimestres}
            />
          </div>

          <div className="autocomplete-container-months">
            <Autocomplete
              placeholder="Mês"
              onChange={handleChangeMonth}
              options={filtersData.months}
            />
          </div>

          <div ref={ref} className="dashboard-customer-graphics-select-filters">
            <SettingsIcon style={{ marginRight: 260, marginTop: 10 }} />
            <div
              className="dashboard-customer-graphics-select-2"
              style={{ height: open ? 150 : 20 }}
            >
              <div
                onClick={() => setOpen(!open)}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
              >
                <span>Widgets</span>{' '}
                {!open ? (
                  <ArrowDownIcon width={20} height={20} />
                ) : (
                  <ArrowUpIcon width={20} height={20} />
                )}
              </div>
              <RenderConditional conditional={open}>
                <div style={{ marginTop: 5 }}>
                  <p onClick={() => handleSelectOption('status-servicos')}>
                    Status de serviços{' '}
                    <RenderConditional conditional={selected.includes('status-servicos')}>
                      <Check />
                    </RenderConditional>
                  </p>

                  <p onClick={() => handleSelectOption('servicos-estados')}>
                    Serviços por estados{' '}
                    <RenderConditional conditional={selected.includes('servicos-estados')}>
                      <Check />
                    </RenderConditional>
                  </p>

                  {/* <p onClick={() => handleSelectOption('status-valores')}>
                    Status de valores{' '}
                    <RenderConditional conditional={selected.includes('status-valores')}>
                      <Check />
                    </RenderConditional>
                  </p> */}

                  <p onClick={() => handleSelectOption('servicos-periodo')}>
                    Serviços por periodo{' '}
                    <RenderConditional conditional={selected.includes('servicos-periodo')}>
                      <Check />
                    </RenderConditional>
                  </p>
                </div>
              </RenderConditional>
            </div>
          </div>
        </div>

        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={items} strategy={verticalListSortingStrategy}>
            {items
              .filter((i) => selected.includes(i))
              .map((id) => (
                <div
                  key={id}
                  className="dashboard-customer-graphics"
                  style={
                    md
                      ? null
                      : selected.length === 1
                        ? { width: '100%' }
                        : { width: id === 'servicos-estados' ? '100%' : '48%' }
                  }
                >
                  <SortableItem id={id}>
                    <GraphicCard
                      id={id}
                      title={graphicsMap[id].title}
                      fullWidth={selected.length === 1}
                      barData={graphicsMap[id].barData}
                      lineData={graphicsMap[id].lineData}
                      pizzaData={graphicsMap[id].pizzaData}
                      defaultType={graphicsMap[id].defaultType as any}
                    />
                  </SortableItem>
                </div>
              ))}
          </SortableContext>
        </DndContext>
      </NewCard>

      <ProgramReportOrderModal
        open={showReport}
        isLoading={isLoadingCreateReport}
        onClose={() => setShowReport(false)}
        onSubmit={(data) => handleCreateReport(data)}
      />
    </div>
  );
}
