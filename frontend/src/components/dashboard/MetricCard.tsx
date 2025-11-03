import { cn } from '@/lib/utils';
import { ArrowUp, ArrowDown, TrendingUp, TrendingDown, Minus } from 'lucide-react';

type MetricCardProps = {
  title: string;
  value: string | number;
  change?: number;
  icon?: React.ReactNode;
  className?: string;
  formatValue?: (value: number) => string;
};

export function MetricCard({
  title,
  value,
  change,
  icon,
  className,
  formatValue,
}: MetricCardProps) {
  const isPositive = change !== undefined ? change >= 0 : null;
  const changeText = change !== undefined ? `${Math.abs(change)}%` : '';
  
  const formattedValue = typeof value === 'number' && formatValue 
    ? formatValue(value) 
    : value;

  return (
    <div className={cn(
      'bg-white dark:bg-gray-800 rounded-lg shadow p-6',
      className
    )}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {title}
        </p>
        {icon && (
          <div className="p-2 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300">
            {icon}
          </div>
        )}
      </div>
      <div className="mt-4">
        <p className="text-3xl font-semibold text-gray-900 dark:text-white">
          {formattedValue}
        </p>
        {change !== undefined && (
          <div className={cn(
            'mt-2 flex items-center text-sm',
            isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400',
            change === 0 && 'text-amber-600 dark:text-amber-400'
          )}>
            {change > 0 && <ArrowUp className="h-4 w-4 mr-1" />}
            {change < 0 && <ArrowDown className="h-4 w-4 mr-1" />}
            {change === 0 && <Minus className="h-4 w-4 mr-1" />}
            <span>{changeText}</span>
            <span className="ml-1 text-xs text-gray-500 dark:text-gray-400">
              vs período anterior
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

type MetricTrendCardProps = Omit<MetricCardProps, 'change'> & {
  trend: 'up' | 'down' | 'neutral';
  trendValue: string | number;
  trendLabel: string;
};

export function MetricTrendCard({
  title,
  value,
  trend,
  trendValue,
  trendLabel,
  icon,
  className,
  formatValue,
}: MetricTrendCardProps) {
  const isPositive = trend === 'up';
  const isNeutral = trend === 'neutral';
  
  const formattedValue = typeof value === 'number' && formatValue 
    ? formatValue(value) 
    : value;

  return (
    <div className={cn(
      'bg-white dark:bg-gray-800 rounded-lg shadow p-6',
      className
    )}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {title}
        </p>
        {icon && (
          <div className="p-2 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300">
            {icon}
          </div>
        )}
      </div>
      <div className="mt-4">
        <p className="text-3xl font-semibold text-gray-900 dark:text-white">
          {formattedValue}
        </p>
        <div className={cn(
          'mt-2 flex items-center text-sm',
          isNeutral 
            ? 'text-amber-600 dark:text-amber-400' 
            : isPositive 
              ? 'text-green-600 dark:text-green-400' 
              : 'text-red-600 dark:text-red-400'
        )}>
          {!isNeutral && (
            <>
              {isPositive ? (
                <TrendingUp className="h-4 w-4 mr-1" />
              ) : (
                <TrendingDown className="h-4 w-4 mr-1" />
              )}
            </>
          )}
          {isNeutral && <Minus className="h-4 w-4 mr-1" />}
          <span>{trendValue}</span>
          <span className="ml-1 text-xs text-gray-500 dark:text-gray-400">
            {trendLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
