import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import './styles.css';

interface Props {
  label: string;
  data: { name: string; value: number }[];
}

export function SimpleLineChart({ data = [], label = 'Quantidade de Serviços' }: Props) {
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
    <ResponsiveContainer width="100%" height={350}>
      <LineChart width={800} data={data} margin={{ top: 5, right: 30, left: 20, bottom: 50 }}>
        <CartesianGrid strokeDasharray="0" vertical={false} />
        <XAxis dataKey="name" angle={-40} textAnchor="end" />
        <YAxis
          ticks={yTicks}
          label={{
            angle: -90,
            position: 'insideLeft',
            style: { textAnchor: 'middle' },
            value: label
          }}
        />
        <Tooltip />
        <Legend values="a" />
        <Line type="monotone" dataKey="value" stroke="#EB660F" />
      </LineChart>
    </ResponsiveContainer>
  );
}
