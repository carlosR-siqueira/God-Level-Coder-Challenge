'use client';

import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, PieLabelRenderProps } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

interface PieChartProps {
  data: { name: string; value: number }[];
  title: string;
}

const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name }: any) => {
  const RADIAN = Math.PI / 180;
  const radius = 25 + innerRadius + (outerRadius - innerRadius);
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="#888"
      textAnchor={x > cx ? 'start' : 'end'}
      dominantBaseline="central"
    >
      {`${name}: ${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export function PieChart({ data, title }: PieChartProps) {
  return (
    <div className="w-full">
      <h3 className="text-center font-medium mb-2">{title}</h3>
      <div className="flex flex-col md:flex-row gap-4">
        <div className="w-full md:w-2/3 h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <RechartsPieChart margin={{ top: 0, right: 10, left: 10, bottom: 10 }}>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={120}
            innerRadius={60}
            fill="#8884d8"
            dataKey="value"
            label={false}
            paddingAngle={2}
            minAngle={3}
          >
            {data.map((entry, index) => {
              // Se tivermos mais canais que cores, repetimos o array de cores
              const colorIndex = index % COLORS.length;
              return <Cell key={`cell-${index}`} fill={COLORS[colorIndex]} />;
            })}
          </Pie>
          <Tooltip 
            formatter={(value: number) => [
              value.toLocaleString('pt-BR'),
              'Vendas'
            ]} 
          />
            </RechartsPieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="w-full md:w-1/3 h-[300px] overflow-y-auto pr-2">
          <div className="grid grid-cols-1 gap-2">
            {data.map((entry, index) => {
              const colorIndex = index % COLORS.length;
              const percentage = (entry.value / data.reduce((sum, item) => sum + item.value, 0)) * 100;
              
              return (
                <div key={`legend-${index}`} className="flex items-center text-sm">
                  <div 
                    className="w-4 h-4 rounded-sm mr-2 flex-shrink-0" 
                    style={{ backgroundColor: COLORS[colorIndex] }}
                  />
                  <span className="truncate flex-1 min-w-0">
                    {entry.name.length > 20 ? `${entry.name.substring(0, 20)}...` : entry.name}
                  </span>
                  <span className="ml-2 font-medium">{percentage.toFixed(1)}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
