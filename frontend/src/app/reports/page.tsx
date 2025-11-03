"use client";

import React, { useMemo, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { DashboardFilters } from '@/components/dashboard/DashboardFilters';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useQuery } from '@tanstack/react-query';

export default function ReportsPage() {
  const [filters, setFilters] = useState<any>({
    dateRange: {
      from: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().slice(0,10),
      to: new Date().toISOString().slice(0,10),
    }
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

  const mutation = useMutation({
    mutationFn: async (body: any) => {
      return api.post('/sales/products/analysis', body);
    }
  });

  const handleFilterChange = (f: any) => setFilters(f);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Relatórios</h1>
      </div>

      <DashboardFilters 
        onFilterChange={handleFilterChange}
        isLoading={isChannelsLoading || isStatusesLoading}
        channels={channels}
        statuses={Array.isArray(statusesRaw) ? statusesRaw : []}
        dateRange={filters.dateRange}
      />

      <Card>
        <CardHeader>
          <CardTitle>Análise de Produtos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <p className="text-sm text-gray-600">Gere uma análise dos produtos mais vendidos usando os filtros acima.</p>
            <div className="flex space-x-2">
              <button
                onClick={() => mutation.mutate(filters)}
                className="px-3 py-2 bg-primary text-white rounded"
              >
                {((mutation as any).isLoading || (mutation as any).status === 'loading' || (mutation as any).status === 'pending') ? 'Gerando...' : 'Gerar Análise'}
              </button>
              <button
                onClick={() => mutation.reset()}
                className="px-3 py-2 border rounded"
              >
                Limpar
              </button>
            </div>

            {mutation.status === 'error' && (
              <div className="text-red-600">Erro ao gerar relatório</div>
            )}

            {mutation.data ? (
              <pre className="bg-gray-100 p-3 rounded max-h-[400px] overflow-auto text-xs">{JSON.stringify(mutation.data, null, 2)}</pre>
            ) : null}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
