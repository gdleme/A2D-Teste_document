import { RenderConditional } from '@/components/RenderConditional';
import React from 'react';
import * as Recharts from 'recharts';
import './styles.css';

interface PieChartWithPaddingAngleProps {
  data: { name: string; value: number }[];
}

const COLORS = ['#8D34F9', '#FF6D01', '#FBBC04', '#34A853', '#A642F4', '#a642f4', 'red'];

const RADIAN = Math.PI / 180;

export function PieChartWithPaddingAngle({ data = [] }: PieChartWithPaddingAngleProps) {
  function renderCustomizedAngle({ cx, cy, midAngle, outerRadius, percent, index }) {
    const radius = outerRadius + 20;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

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
            {`${data[index].name}   ${(percent * 100).toFixed(0)}%`}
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
          <Recharts.PieChart width={500} height={250}>
            <Recharts.Pie
              cx="50%"
              cy="50%"
              data={data}
              innerRadius={50}
              outerRadius={100}
              fill="#8884d8"
              paddingAngle={0}
              dataKey="value"
              label={renderCustomizedAngle}
            >
              {data.map((_entry, index) => (
                <Recharts.Cell
                  key={`cell-${
                    // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                    index
                  }`}
                  stroke="none"
                  fill={COLORS[index]}
                />
              ))}
            </Recharts.Pie>
          </Recharts.PieChart>
        </Recharts.ResponsiveContainer>
      </RenderConditional>

      <RenderConditional conditional={conditional}>
        <div className="container-graphic-angle">
          <div className="graphic-angle">
            <div className="graphic-content-angle" />
          </div>

          <div className="legend-angle legend-iniciar-angle">
            <p>A iniciar 0%</p>
          </div>

          <div className="legend-angle legend-andamento-angle">
            <p>Em andamento 0%</p>
          </div>

          <div className="legend-angle legend-concluidos-angle">
            <p>Concluídos 0%</p>
          </div>
        </div>
      </RenderConditional>
    </>
  );
}
