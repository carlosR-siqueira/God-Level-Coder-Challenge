"use client";

import React, { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { mapStatusToValidValue, formatStatusForDisplay } from '@/lib/constants';
import { DashboardFilters } from '@/components/dashboard/DashboardFilters';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

type Filters = {
  dateRange: { from: string; to: string };
  channel?: string;
  status?: string;
  customerName?: string;
};

export default function SalesPage() {
  const [filters, setFilters] = useState<Partial<Filters>>(() => ({
    dateRange: {
      from: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().slice(0,10),
      to: new Date().toISOString().slice(0,10),
    }
  }));

  // Metadata for filters (channels, statuses)
  const { data: channelsRaw = [], isLoading: isChannelsLoading } = useQuery<{ id: number; name: string; type: string }[]>({
    queryKey: ['metadata', 'channels'],
    queryFn: () => api.get('/metadata/channels'),
  });

  const { data: statusesRaw = [], isLoading: isStatusesLoading } = useQuery<string[]>({
    queryKey: ['metadata', 'statuses'],
    queryFn: () => api.get('/metadata/statuses'),
  });

  const channels = useMemo(() => {
    const seen = new Set<number>();
    return (channelsRaw || [])
      .filter(c => {
        if (seen.has(c.id)) return false;
        seen.add(c.id);
        return true;
      })
      .map(c => ({ id: String(c.id), name: c.name }));
  }, [channelsRaw]);

  const { data: sales = [], isLoading, error, refetch } = useQuery({
    queryKey: ['sales', filters],
    queryFn: async () => {
      // Build query params for the backend
      const params = new URLSearchParams();
      
      // Adiciona filtros de data
      if (filters.dateRange?.from && filters.dateRange?.to) {
        params.append('startDate', filters.dateRange.from);
        params.append('endDate', filters.dateRange.to);
      }
      
      // Adiciona filtro de canal
      if (filters.channel && filters.channel !== 'all') {
        params.append('salesChannelId', String(filters.channel));
      }
      
      // Adiciona filtro de status
      if (filters.status && filters.status !== 'all') {
        params.append('status', mapStatusToValidValue(filters.status));
      }
      
      // Adiciona filtro de cliente
      if (filters.customerName?.trim()) {
        params.append('customerName', filters.customerName.trim());
      }

      const url = `/sales/date-range?${params.toString()}`;
      return api.get<any[]>(url);
    },
    enabled: !!filters.dateRange,
  });

  const handleFilterChange = (newFilters: Partial<Filters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const customers = useMemo(() => {
    const map = new Map<string, number>();
    (sales || []).forEach(s => {
      const name = (s.customer || 'Cliente não informado').trim();
      map.set(name, (map.get(name) || 0) + 1);
    });
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }, [sales]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Vendas</h1>
      </div>

      <DashboardFilters 
        onFilterChange={handleFilterChange} 
        isLoading={isLoading || isChannelsLoading || isStatusesLoading}
        channels={channels}
        statuses={Array.isArray(statusesRaw) ? statusesRaw : []}
        dateRange={filters.dateRange}
      />

      <Card>
        <CardHeader>
          <CardTitle>Lista de Vendas</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div>Carregando...</div>
          ) : error ? (
            <div className="text-red-600">Erro ao carregar vendas</div>
          ) : sales.length === 0 ? (
            <div>Nenhuma venda encontrada para os filtros aplicados.</div>
          ) : (
            <div className="overflow-auto max-h-[420px]">
              <table className="w-full text-sm">
                <thead className="text-left">
                  <tr>
                    <th className="p-2">ID</th>
                    <th className="p-2">Data</th>
                    <th className="p-2">Cliente</th>
                    <th className="p-2">Valor</th>
                    <th className="p-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {sales.map((s: any) => (
                    <tr key={s.id} className="border-t">
                      <td className="p-2">{s.id}</td>
                      <td className="p-2">{new Date(s.date).toLocaleString()}</td>
                      <td className="p-2">{s.customer || '—'}</td>
                      <td className="p-2 text-right">{Number(s.amount || s.total || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
                      <td className="p-2">{s.saleStatusDesc || s.status || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Clientes (derivado de vendas)</CardTitle>
        </CardHeader>
        <CardContent>
          {customers.length === 0 ? (
            <div>Nenhum cliente encontrado</div>
          ) : (
            <ul className="list-disc pl-5">
              {customers.map(c => (
                <li key={c.name}>{c.name} — {c.count} compra(s)</li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
