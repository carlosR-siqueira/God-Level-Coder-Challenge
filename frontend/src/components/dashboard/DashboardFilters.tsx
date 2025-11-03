'use client';

import { useState, useEffect, useCallback } from 'react';
import { format, subDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Calendar as CalendarIcon } from 'lucide-react';
import type { DateRange } from 'react-day-picker';

// Tipos para os filtros
export type DashboardFilters = {
  dateRange: {
    from: string;
    to: string;
  };
  channel?: string;
  status?: string;
  customerName?: string;
};

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { formatStatusForDisplay } from '@/lib/constants';

type DashboardFiltersProps = {
  onFilterChange: (filters: DashboardFilters) => void;
  isLoading?: boolean;
  channels?: Array<{ id: string; name: string }>;
  statuses?: string[];
  dateRange?: { from: string; to: string };
  channel?: string;
  status?: string;
  customerName?: string;
};

export function DashboardFilters({ 
  onFilterChange, 
  isLoading = false, 
  channels = [], 
  statuses = [],
  dateRange,
  channel: propChannel,
  status: propStatus,
  customerName: propCustomerName
}: DashboardFiltersProps) {
  const [date, setDate] = useState<DateRange | undefined>(() => {
    if (dateRange?.from && dateRange?.to) {
      return {
        from: new Date(dateRange.from),
        to: new Date(dateRange.to)
      };
    }
    return {
      from: subDays(new Date(), 30),
      to: new Date(),
    };
  });
  
  const [channel, setChannel] = useState<string>(propChannel || 'all');
  const [status, setStatus] = useState<string>(propStatus || 'all');
  const [customerName, setCustomerName] = useState<string>(propCustomerName || '');
  
  // Atualizar estados internos quando as props mudarem
  useEffect(() => {
    if (dateRange?.from && dateRange?.to) {
      setDate({
        from: new Date(dateRange.from),
        to: new Date(dateRange.to)
      });
    }
    
    if (propChannel !== undefined) {
      setChannel(propChannel);
    }
    
    if (propStatus !== undefined) {
      setStatus(propStatus);
    }
    
    if (propCustomerName !== undefined) {
      setCustomerName(propCustomerName);
    }
  }, [dateRange, propChannel, propStatus, propCustomerName]);

  // Aplicar filtros
  const applyFilters = useCallback(() => {
    const from = date?.from || subDays(new Date(), 30);
    const to = date?.to || new Date();
    
    const filters: DashboardFilters = {
      dateRange: {
        from: format(from, 'yyyy-MM-dd'),
        to: format(to, 'yyyy-MM-dd'),
      },
    };

    // Adiciona os outros filtros apenas se forem diferentes dos valores padrão
    if (channel && channel !== 'all') {
      filters.channel = channel;
    }
    
    if (status && status !== 'all') {
      filters.status = status;
    }
    
    if (customerName?.trim()) {
      filters.customerName = customerName.trim();
    }
    
    console.log('Aplicando filtros:', filters);
    onFilterChange(filters);
  }, [date, channel, status, customerName, onFilterChange]);
  
  // Limpar filtros
  const clearFilters = () => {
    const defaultDate = {
      from: subDays(new Date(), 30),
      to: new Date(),
    };
    
    // Atualiza os estados locais
    setDate(defaultDate);
    setChannel('all');
    setStatus('all');
    setCustomerName('');
    
    // Aplicar filtros limpos com todos os valores padrão
    const filters: DashboardFilters = {
      dateRange: {
        from: format(defaultDate.from, 'yyyy-MM-dd'),
        to: format(defaultDate.to, 'yyyy-MM-dd'),
      },
      channel: 'all',
      status: 'all',
      customerName: ''
    };
    
    console.log('Limpando filtros:', filters);
    onFilterChange(filters);
  };

  // Função para lidar com o submit do formulário
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Impede o recarregamento da página
    applyFilters();
  };

  return (
    <form onSubmit={handleSubmit}>
      <Card className="mb-6">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Filtros</CardTitle>
        </CardHeader>
        <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {/* Período */}
          <div className="space-y-2">
            <Label htmlFor="date-range">Período</Label>
            <div className="grid gap-2">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    id="date-range"
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date?.from ? (
                      date.to ? (
                        <>
                          {format(date.from, 'dd/MM/yyyy')} - {' '}
                          {format(date.to, 'dd/MM/yyyy')}
                        </>
                      ) : (
                        format(date.from, 'dd/MM/yyyy')
                      )
                    ) : (
                      <span>Selecione um período</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    initialFocus
                    mode="range"
                    selected={date}
                    onSelect={(range) => {
                      if (!range?.from || !range?.to) {
                        setDate(range);
                        return;
                      }
                      // Garante que a data from seja menor ou igual à data to
                      setDate({
                        from: range.from < range.to ? range.from : range.to,
                        to: range.from < range.to ? range.to : range.from
                      });
                    }}
                    numberOfMonths={2}
                    locale={ptBR}
                    className="rounded-md border"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Canal */}
          <div className="space-y-2">
            <Label htmlFor="channel">Canal</Label>
            <Select value={channel} onValueChange={setChannel}>
              <SelectTrigger id="channel">
                <SelectValue placeholder="Selecione um canal" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Canais</SelectItem>
                {channels.map((channel) => (
                  <SelectItem key={channel.id} value={channel.id}>
                    {channel.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger id="status">
                <SelectValue placeholder="Selecione um status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Status</SelectItem>
                {statuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {formatStatusForDisplay(status)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Cliente */}
          <div className="space-y-2">
            <Label htmlFor="customer">Cliente</Label>
            <Input
              id="customer"
              placeholder="Buscar por cliente"
              value={customerName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCustomerName(e.target.value)}
            />
          </div>

          {/* Botões */}
          <div className="flex items-end space-x-2">
            <Button 
              variant="outline" 
              onClick={clearFilters}
              disabled={isLoading}
              className="flex-1"
            >
              Limpar
            </Button>
            <Button 
              type="submit"
              disabled={isLoading}
              className="flex-1"
            >
              {isLoading ? 'Aplicando...' : 'Aplicar'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
    </form>
  );
}
