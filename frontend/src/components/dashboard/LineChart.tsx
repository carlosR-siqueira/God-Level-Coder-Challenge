'use client';

import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface LineChartProps {
  data: { date: string; value: number }[];
  title: string;
}

export function LineChart({ data, title }: LineChartProps) {
  return (
    <div className="h-[300px] w-full">
      <h3 className="text-center font-medium mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLineChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="date"
            tickFormatter={(date) => {
              if (typeof date === 'string' && date.includes('/')) {
                // Se já estiver no formato DD/MM/YYYY ou DD/MM
                return date;
              }
              try {
                const d = new Date(date);
                return isNaN(d.getTime()) ? date : d.toLocaleDateString('pt-BR');
              } catch (e) {
                return date || 'Data inválida';
              }
            }}
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            tickFormatter={(value) => {
              if (typeof value === 'number') {
                return value.toLocaleString('pt-BR');
              }
              return value || '0';
            }}
            tick={{ fontSize: 12 }}
          />
          <Tooltip 
            formatter={(value: any) => {
              const numValue = Number(value);
              return [
                !isNaN(numValue) ? numValue.toLocaleString('pt-BR') : value,
                'Vendas'
              ];
            }}
            labelFormatter={(label) => {
              if (typeof label === 'string' && label.includes('/')) {
                return `Data: ${label}`;
              }
              try {
                const d = new Date(label);
                return `Data: ${isNaN(d.getTime()) ? label : d.toLocaleDateString('pt-BR')}`;
              } catch (e) {
                return `Data: ${label || 'Desconhecida'}`;
              }
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="value" 
            name="Vendas" 
            stroke="#4f46e5" 
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 6 }}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
}
