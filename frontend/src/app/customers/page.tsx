"use client";

import React, { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { DashboardFilters } from '@/components/dashboard/DashboardFilters';

export default function CustomersPage() {
  const [filters, setFilters] = useState<any>({
    dateRange: {
      from: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().slice(0,10),
      to: new Date().toISOString().slice(0,10),
    }
  });

  // Fetch sales and extract customers
  const { data: sales = [], isLoading } = useQuery({
    queryKey: ['customers-from-sales', filters],
    queryFn: async () => {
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
        params.append('status', String(filters.status));
      }
      
      // Adiciona filtro de cliente
      if (filters.customerName?.trim()) {
        params.append('customerName', filters.customerName.trim());
      }
      return api.get<any[]>(`/sales/date-range?${params.toString()}`);
    },
    enabled: !!filters.dateRange
  });

  // Metadata for filters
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

  const customers = useMemo(() => {
    const map = new Map<string, { lastPurchase?: string; purchases: number }>();
    (sales || []).forEach(s => {
      const name = (s.customer || 'Cliente não informado').trim();
      const existing = map.get(name) || { purchases: 0 };
      existing.purchases += 1;
      existing.lastPurchase = (!existing.lastPurchase || new Date(s.date) > new Date(existing.lastPurchase)) ? s.date : existing.lastPurchase;
      map.set(name, existing);
    });
    return Array.from(map.entries()).map(([name, data]) => ({ name, ...data }));
  }, [sales]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Clientes</h1>
      </div>

      <DashboardFilters 
        onFilterChange={(f) => setFilters(f)}
        isLoading={isLoading || isChannelsLoading || isStatusesLoading}
        channels={channels}
        statuses={Array.isArray(statusesRaw) ? statusesRaw : []}
        dateRange={filters.dateRange}
      />

      <Card>
        <CardHeader>
          <CardTitle>Lista de Clientes</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div>Carregando...</div>
          ) : customers.length === 0 ? (
            <div>Nenhum cliente encontrado</div>
          ) : (
            <div className="overflow-auto max-h-[480px]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left">
                    <th className="p-2">Cliente</th>
                    <th className="p-2">Compras</th>
                    <th className="p-2">Última Compra</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map(c => (
                    <tr key={c.name} className="border-t">
                      <td className="p-2">{c.name}</td>
                      <td className="p-2">{c.purchases}</td>
                      <td className="p-2">{c.lastPurchase ? new Date(c.lastPurchase).toLocaleString() : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
