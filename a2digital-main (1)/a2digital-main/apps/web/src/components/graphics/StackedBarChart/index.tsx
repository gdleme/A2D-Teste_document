import React from 'react';
import * as Recharts from 'recharts';

import './styles.css';

interface StackedBarChartProps {
  label: string;
  angle?: boolean;
  data: { name: string; value: number }[];
}

export function StackedBarChart({
  data = [],
  label = 'Quantidade de Serviços'
}: StackedBarChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  const calculateTicks = (total: number, levels: number): number[] => {
    if (total === 0 || levels <= 0) return [0];
    const step = Math.round(total / levels);
    const ticks: number[] = [];

    for (let i = 1; i <= levels; i++) {
      let value = step * i;
      if (i === levels) value = total;
      ticks.push(value);
    }

    return ticks;
  };

  const yTicks = calculateTicks(total, 4);

  return (
    <Recharts.ResponsiveContainer width="100%" height={350}>
      <Recharts.BarChart
        width={800}
        height={400}
        data={data}
        margin={{ top: 20, right: 50, left: 0, bottom: 50 }}
      >
        <Recharts.CartesianGrid strokeDasharray="0" vertical={false} />

        <Recharts.XAxis dataKey="name" angle={-40} textAnchor="end" tickLine={false} />

        <Recharts.YAxis
          ticks={yTicks}
          label={{
            angle: -90,
            position: 'insideLeft',
            style: { textAnchor: 'middle' },
            value: label
          }}
        />
        <Recharts.Tooltip />
        <Recharts.Bar stackId="a" dataKey="value" fill="#EB660F" stroke="none" barSize={50} />
      </Recharts.BarChart>
    </Recharts.ResponsiveContainer>
  );
}
