import type React from 'react';
import { useEffect, useRef, useState } from 'react';

import { capitalize } from '@mui/material';
import Image from 'next/image';

import MoveImage from '@/assets/images/move.png';

import { RenderConditional } from '@/components';
import { ArrowDownIcon, ArrowUpIcon, SettingsIcon } from '@/components/Icon/Icons';
import { PieChartWithCustomizedLabel } from '@/components/graphics/PieChartWithCustomizedLabel';
import { StackedBarChart } from '@/components/graphics/StackedBarChart';

import './styles.css';
import { SimpleLineChart } from '@/components/graphics/SimpleLineChart';
import { Check } from '@mui/icons-material';

interface GraphicCardProps {
  id: string;
  title: string;
  fullWidth: boolean;
  defaultType: GraphicType;
  barData: { name: string; value: number }[];
  pizzaData: { name: string; value: number }[];
  lineData: { name: string; value: number }[];
}

const GRAPHIC_TYPES = ['pizza', 'barras', 'linhas'] as const;

type GraphicType = (typeof GRAPHIC_TYPES)[number];

export function GraphicCard({ id, title, defaultType, fullWidth, ...props }: GraphicCardProps) {
  const [selected, setSelected] = useState('');
  const localStorageKey = `graphic-type-${id}`;
  const ref = useRef<HTMLDivElement | null>(null);
  const [showOptions, setShowOptions] = useState(false);
  const [type, setType] = useState<GraphicType>('barras');
  const { barData = [], pizzaData = [] } = props;

  useEffect(() => {
    const saved = localStorage.getItem(localStorageKey) as GraphicType | null;
    if (saved && GRAPHIC_TYPES.includes(saved)) {
      setType(saved);
    } else {
      setType(defaultType);
    }
  }, [localStorageKey, defaultType]);

  const handleChange = (value: GraphicType) => {
    setType(value);
    localStorage.setItem(localStorageKey, value);
  };

  const renderChart = () => {
    switch (type) {
      case 'pizza':
        return <PieChartWithCustomizedLabel data={pizzaData} />;
      case 'barras':
        return <StackedBarChart data={barData} label="Quantidade de Serviços" angle={true} />;
      // case 'barras':
      //   return <PieChartWithPaddingAngle data={lineData} />;
      case 'linhas':
        return <SimpleLineChart data={barData} label="Quantidade de Serviços" />;
      default:
        return null;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const isClickInside = ref.current?.contains(event.target as Node);

      if (!isClickInside) {
        setSelected('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div
      className="dashboard-customer-graphics-card"
      style={fullWidth && type === 'barras' ? { width: '100%' } : {}}
    >
      <div className="dashboard-customer-graphics-header">
        <div style={{ cursor: 'move' }}>
          <Image width={24} height={24} src={MoveImage} alt="" />
        </div>

        <div ref={ref} style={{ display: 'flex', alignItems: 'center' }}>
          <button
            type="button"
            data-no-dnd="true"
            onClick={() => setSelected((prev) => (prev === id ? '' : id))}
            style={{
              border: 'none',
              cursor: 'pointer',
              background: 'white',
              marginRight: id === 'servicos-estados' ? 40 : 10
            }}
          >
            <SettingsIcon />
          </button>
          <RenderConditional conditional={selected === id}>
            <div className="relative" style={{ width: 90, marginTop: -30 }}>
              <div
                className="customer-graphics-select"
                onClick={() => setShowOptions(!showOptions)}
                style={{ right: id === 'servicos-estados' ? 10 : undefined }}
              >
                <div>
                  <span>{capitalize(type)}</span>
                  {showOptions ? <ArrowUpIcon /> : <ArrowDownIcon />}
                </div>
                <RenderConditional conditional={showOptions}>
                  <RenderConditional conditional={id !== 'servicos-estados'}>
                    <div
                      onClick={() => handleChange('pizza')}
                      className="customer-graphics-select-option"
                    >
                      <span>Pizza</span>
                      {type === 'pizza' && <Check />}
                    </div>
                  </RenderConditional>
                  <div
                    onClick={() => handleChange('barras')}
                    className="customer-graphics-select-option"
                  >
                    <span>Barras</span>
                    {type === 'barras' && <Check />}
                  </div>
                  <div
                    onClick={() => handleChange('linhas')}
                    className="customer-graphics-select-option"
                  >
                    <span>Linhas</span>
                    {type === 'linhas' && <Check />}
                  </div>
                  {/* <div
                      onClick={() => handleChange('linhas-simples')}
                      className="customer-graphics-select-option"
                    >
                      <span>Linhas</span>
                      {type === 'linhas-simples' && <Check />}
                    </div> */}
                </RenderConditional>
              </div>
            </div>
          </RenderConditional>
        </div>
      </div>
      <p className="dashboard-customer-graphics-title">{title}</p>
      <div style={{ display: 'flex', justifyContent: 'center' }}>{renderChart()}</div>
    </div>
  );
}
