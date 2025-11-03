'use client';

import { useMemo } from 'react';
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

type LineData = {
  name: string;
  [key: string]: string | number;
};

type LineChartProps = {
  data: LineData[];
  lines: Array<{
    dataKey: string;
    name: string;
    color: string;
    strokeWidth?: number;
  }>;
  xAxisKey: string;
  yAxisLabel?: string;
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  tooltipFormatter?: (value: any, name: string, props: any) => [string, string];
  xAxisFormatter?: (value: any) => string;
  yAxisFormatter?: (value: any) => string;
};

export function LineChart({
  data,
  lines,
  xAxisKey,
  yAxisLabel,
  height = 300,
  showGrid = true,
  showLegend = true,
  tooltipFormatter,
  xAxisFormatter,
  yAxisFormatter,
}: LineChartProps) {
  const defaultTooltipFormatter = (value: any, name: string) => {
    return [value, name];
  };

  const defaultXAxisFormatter = (value: any) => {
    if (value instanceof Date) {
      return format(value, 'dd/MM/yyyy');
    }
    return value;
  };

  const defaultYAxisFormatter = (value: any) => {
    if (typeof value === 'number') {
      return value.toLocaleString('pt-BR');
    }
    return value;
  };

  const chartData = useMemo(() => {
    return data.map((item) => ({
      ...item,
      [xAxisKey]: xAxisFormatter
        ? xAxisFormatter(item[xAxisKey])
        : defaultXAxisFormatter(item[xAxisKey]),
    }));
  }, [data, xAxisKey, xAxisFormatter]);

  return (
    <div style={{ width: '100%', height }} className="text-sm">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLineChart
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: yAxisLabel ? 0 : 20,
            bottom: 5,
          }}
        >
          {showGrid && <CartesianGrid strokeDasharray="3 3" />}
          <XAxis
            dataKey={xAxisKey}
            tickFormatter={xAxisFormatter || defaultXAxisFormatter}
            tick={{ fontSize: 12 }}
            tickMargin={10}
          />
          <YAxis
            tickFormatter={yAxisFormatter || defaultYAxisFormatter}
            tick={{ fontSize: 12 }}
            width={yAxisLabel ? 80 : 60}
            label={{
              value: yAxisLabel,
              angle: -90,
              position: 'insideLeft',
              style: { textAnchor: 'middle' },
            }}
          />
          <Tooltip
            formatter={tooltipFormatter || defaultTooltipFormatter}
            labelFormatter={(label) => {
              if (xAxisFormatter) {
                return xAxisFormatter(label);
              }
              return label;
            }}
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '0.375rem',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
              padding: '0.5rem',
              fontSize: '0.875rem',
            }}
          />
          {showLegend && (
            <Legend
              verticalAlign="top"
              height={36}
              iconType="circle"
              iconSize={8}
              wrapperStyle={{
                paddingBottom: '20px',
              }}
            />
          )}
          {lines.map((line) => (
            <Line
              key={line.dataKey}
              type="monotone"
              dataKey={line.dataKey}
              name={line.name}
              stroke={line.color}
              strokeWidth={line.strokeWidth || 2}
              dot={false}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
          ))}
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
}
