import { RenderConditional } from '@/components/RenderConditional';
import React from 'react';
import * as Recharts from 'recharts';
import './styles.css';

interface PieChartWithCustomizedLabelProps {
  data: { name: string; value: number }[];
}

const RADIAN = Math.PI / 180;

const COLORS = ['#FF5733', '#8D34F9', '#FF6D01', '#FBBC04', '#34A853', '#A642F4', '#4285F4'];

export function PieChartWithCustomizedLabel({ data = [] }: PieChartWithCustomizedLabelProps) {
  function renderCustomized({ cx, cy, midAngle, outerRadius, percent, index }) {
    const value = outerRadius + 20;
    const x = cx + value * Math.cos(-midAngle * RADIAN);
    const y = cy + value * Math.sin(-midAngle * RADIAN);

    const zeroIndexes = data
      .map((item, idx) => (item.value === 0 ? idx : null))
      .filter((idx) => idx !== null);
    const zeroPosition = zeroIndexes.indexOf(index);

    return (
      <>
        <line
          x2={x}
          y2={y}
          stroke="gray"
          strokeWidth={1}
          y1={cy + outerRadius * Math.sin(-midAngle * RADIAN)}
          x1={cx + outerRadius * Math.cos(-midAngle * RADIAN)}
        />

        <RenderConditional conditional={data[index].value !== 0}>
          <text
            x={x}
            y={y}
            fill="white"
            textAnchor={x > cx ? 'start' : 'end'}
            dominantBaseline="central"
          >
            {`${data[index].name} ${(percent * 100).toFixed(0)}%`}
          </text>
        </RenderConditional>

        <RenderConditional conditional={data[index].value === 0}>
          <text
            x={x}
            fill="white"
            y={y + zeroPosition * 12}
            dominantBaseline="central"
            textAnchor={x > cx ? 'start' : 'end'}
          >
            {`${data[index].name} 0%`}
          </text>
        </RenderConditional>
      </>
    );
  }

  const conditional = data.every((item) => item.value === 0);

  return (
    <>
      <RenderConditional conditional={!conditional}>
        <Recharts.ResponsiveContainer width="100%" height={300}>
          <Recharts.PieChart width={400} height={400}>
            <Recharts.Pie
              cx="50%"
              cy="50%"
              data={data}
              fill="#8884d8"
              dataKey="value"
              labelLine={false}
              outerRadius={100}
              isAnimationActive={false}
              label={renderCustomized}
            >
              {data.map((_entry, index) => (
                <Recharts.Cell stroke="none" key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Recharts.Pie>
          </Recharts.PieChart>
        </Recharts.ResponsiveContainer>
      </RenderConditional>

      <RenderConditional conditional={conditional}>
        <div className="container-graphic">
          <div className="graphic" />

          <div className="legend legend-concluidos">
            <p>Concluído 0%</p>
          </div>

          <div className="legend legend-andamento">
            <p>Em andamento 0%</p>
          </div>

          <div className="legend legend-iniciar">
            <p>A iniciar 0%</p>
          </div>

          <div className="legend legend-suspensos">
            <p>Suspenso 0%</p>
          </div>

          <div className="legend legend-cancelados">
            <p>Cancelado 0%</p>
          </div>
        </div>
      </RenderConditional>
    </>
  );
}
