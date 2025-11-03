'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { mapStatusToValidValue } from '@/lib/constants';
import { useAuthStore } from '@/lib/auth';
import { format, subDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart } from '@/components/dashboard/PieChart';
import { LineChart } from '@/components/dashboard/LineChart';
import { DashboardFilters } from '@/components/dashboard/DashboardFilters';

// Tipos para os dados da API
type SalesData = {
  date: string;
  total?: number;
  value?: number;
  count?: number;
};

// Mapeamento de canais para nomes amigáveis
const CHANNEL_NAMES: Record<string, string> = {
  '7': 'Balcão',
  '8': 'WhatsApp',
  '9': 'iFood',
  '10': 'Site',
  '11': 'Telefone',
  '12': 'App'
};

interface RecentSale {
  id: string;
  date: string;
  customer: string;
  amount: number;
  status: string;
  channel_id?: string;
  total_discount: number | null;
  delivery_fee: number | null;
}

type DashboardData = {
  totalSales: number;
  averageTicket: number;
  totalRevenue: number;
  totalCustomers: number;
  conversionRate: number;
  salesByChannel: Record<string, number>;
  salesByStatus: Record<string, number>;
  recentSales: Array<RecentSale>;
  salesTrend: SalesData[];
  salesByDay: SalesData[];
};

// Dados padrão para o estado inicial
const defaultDashboardData: DashboardData = {
  totalSales: 0,
  averageTicket: 0,
  totalRevenue: 0,
  totalCustomers: 0,
  conversionRate: 0,
  salesByChannel: {},
  salesByStatus: {},
  recentSales: [],
  salesTrend: [],
  salesByDay: [],};

// Componente principal do dashboard
export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  
  // Tipo para os filtros
  type Filters = {
    dateRange: {
      from: string;
      to: string;
    };
    channel?: string | undefined;
    status?: string | undefined;
    customerName?: string | undefined;
  };

  // Estado para os filtros
  const [filters, setFilters] = useState<Filters>(() => ({
    dateRange: {
      from: format(subDays(new Date(), 30), 'yyyy-MM-dd'),
      to: format(new Date(), 'yyyy-MM-dd'),
    }
  }));

  // Metadados dinâmicos para filtros
  const { data: channelsRaw = [] } = useQuery<{ id: number; name: string; type: string }[]>({
    queryKey: ['metadata', 'channels'],
    queryFn: () => api.get('/metadata/channels'),
  });

  const channels = useMemo(() => {
    const seen = new Set<number>();
    return channelsRaw
      .filter(c => {
        if (seen.has(c.id)) return false;
        seen.add(c.id);
        return true;
      })
      .map(c => ({ id: String(c.id), name: c.name }));
  }, [channelsRaw]);

  const { data: statuses = [] } = useQuery<string[]>({
    queryKey: ['metadata', 'statuses'],
    queryFn: () => api.get('/metadata/statuses'),
  });
  
  // Redireciona para o login se não estiver autenticado
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      console.log('Nenhum token encontrado, redirecionando para o login...');
      router.push('/login');
    }
  }, [router]);

  // Função para lidar com mudanças nos filtros
  const handleFilterChange = (newFilters: Partial<Filters>) => {
    console.log('Novos filtros recebidos:', newFilters);
    
    setFilters(prev => {
      const updatedFilters = { ...prev };
      
      // Atualiza o dateRange se estiver presente nos novos filtros
      if (newFilters.dateRange) {
        updatedFilters.dateRange = newFilters.dateRange;
      }
      
      // Atualiza os outros filtros
      if ('channel' in newFilters) {
        updatedFilters.channel = newFilters.channel === 'all' || newFilters.channel === '' ? undefined : newFilters.channel;
      }
      
      if ('status' in newFilters) {
        updatedFilters.status = newFilters.status === 'all' || newFilters.status === '' ? undefined : newFilters.status;
      }
      
      if ('customerName' in newFilters) {
        updatedFilters.customerName = newFilters.customerName?.trim() || undefined;
      }
      
      console.log('Filtros atualizados:', updatedFilters);
      return updatedFilters;
    });
  };

  // Buscar dados do dashboard
  const { data: dashboardData, isLoading, error } = useQuery<DashboardData>({
    queryKey: ['dashboard', filters],
    queryFn: async () => {
      console.log('Iniciando busca com filtros:', filters);
      const params = new URLSearchParams();
      
      // Adiciona o range de datas
      if (filters.dateRange?.from && filters.dateRange?.to) {
        params.append('startDate', filters.dateRange.from);
        params.append('endDate', filters.dateRange.to);
        console.log('Adicionando datas:', { 
          startDate: filters.dateRange.from, 
          endDate: filters.dateRange.to 
        });
      }
      
      // Adiciona os outros filtros
      if (filters.channel !== undefined && filters.channel !== '' && filters.channel !== 'all') {
        params.append('salesChannelId', String(filters.channel));
        console.log('Adicionando filtro salesChannelId:', filters.channel);
      }
      
      if (filters.status !== undefined && filters.status !== '' && filters.status !== 'all') {
        const mappedStatus = mapStatusToValidValue(filters.status);
        params.append('status', mappedStatus);
        console.log('Adicionando filtro status:', mappedStatus);
      }
      
      if (filters.customerName !== undefined && filters.customerName !== '') {
        params.append('customerName', String(filters.customerName).trim());
        console.log('Adicionando filtro customerName:', filters.customerName);
      }
      
      const queryString = params.toString();
      console.log('String de consulta:', queryString);

      const token = localStorage.getItem('auth_token');
      if (!token) {
        console.error('Erro: Nenhum token de autenticação encontrado no localStorage');
        throw new Error('Nenhum token de autenticação encontrado');
      }

      console.log('Buscando dados do dashboard...');
      
      try {
        const url = `/dashboard?${params.toString()}`;
        console.log('URL da requisição:', url);
        const data = await api.get<DashboardData>(url);
        console.log('Dados recebidos:', data);
        return data;
      } catch (error: unknown) {
        console.error('Erro ao buscar dados do dashboard:', error);
        
        // Tratamento de erro mais seguro com type guards
        if (error && typeof error === 'object' && 'response' in error) {
          const apiError = error as {
            response?: {
              status?: number;
              data?: any;
              headers?: any;
            };
          };
          
          console.error('Detalhes do erro:', {
            status: apiError.response?.status,
            data: apiError.response?.data,
            headers: apiError.response?.headers
          });
        }
        
        // Relança o erro para o React Query lidar com ele
        throw new Error('Falha ao carregar os dados do dashboard');
      }
    },
  });

  // Dados seguros para evitar erros de undefined
  const safeData = dashboardData || defaultDashboardData;

  // Pegar apenas os 5 itens mais recentes
  const recentSales = useMemo(() => {
    // Ordena por data (mais recente primeiro) e pega os 5 primeiros
    return [...safeData.recentSales]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5)
      .map(sale => {
        // Ajusta datas inválidas (como 2001) para a data atual
        const saleDate = new Date(sale.date);
        const isValidDate = !isNaN(saleDate.getTime()) && saleDate.getFullYear() > 2005;
        
        return {
          ...sale,
          date: isValidDate ? sale.date : new Date().toISOString(),
          // Formata o valor para evitar processamento repetitivo
          formattedAmount: Number(sale.amount).toLocaleString('pt-BR', { 
            style: 'currency', 
            currency: 'BRL',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })
        };
      });
  }, [safeData.recentSales]);

  // Preparar dados para os gráficos
  const chartData = useMemo(() => {
    return safeData.salesByDay.map((item: any) => {
      const raw = item.date;
      let label = raw;
      const d = new Date(raw);
      if (!isNaN(d.getTime())) {
        label = d.toLocaleDateString('pt-BR');
      } else if (typeof raw === 'string' && raw.includes('/')) {
        // já é um rótulo tipo DD/MM
        label = raw;
      }
      return {
        date: label,
        value: item.value || item.total || item.count || 0,
      };
    });
  }, [safeData.salesByDay]);

  const salesByChannelData = useMemo(() => 
    Object.entries(safeData.salesByChannel).map(([name, value]) => ({
      name,
      value: Number(value) || 0
    })),
    [safeData.salesByChannel]
  );

  const salesByStatusData = useMemo(() => 
    Object.entries(safeData.salesByStatus).map(([name, value]) => ({
      name,
      value: Number(value) || 0
    })),
    [safeData.salesByStatus]
  );

  return (
    <div className="space-y-6 px-2 sm:px-4 max-w-full overflow-x-hidden">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Visão Geral</h1>
      </div>
      
      {/* Componente de Filtros */}
      <DashboardFilters 
        onFilterChange={handleFilterChange}
        isLoading={isLoading}
        channels={channels}
        statuses={Array.isArray(statuses) ? statuses : []}
      />
      
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      ) : error ? (
        <div className="bg-red-50 p-4 rounded-md">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">Erro ao carregar dados do dashboard. Tente novamente mais tarde.</p>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Cards de métricas */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Vendas Totais</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{safeData.totalSales.toLocaleString('pt-BR')}</div>
                <p className="text-xs text-muted-foreground">+12.3% em relação ao mês passado</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Ticket Médio</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {safeData.averageTicket.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  })}
                </div>
                <p className="text-xs text-muted-foreground">+8.1% em relação ao mês passado</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Faturamento Total</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {safeData.totalRevenue.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  })}
                </div>
                <p className="text-xs text-muted-foreground">+12.3% em relação ao mês passado</p>
              </CardContent>
            </Card>
          </div>

          {/* Seção de gráficos */}
          <div className="grid gap-4 md:gap-6 md:grid-cols-2">
            {/* Gráfico de vendas por dia */}
            <Card>
              <CardHeader>
                <CardTitle>Vendas por Dia</CardTitle>
              </CardHeader>
              <CardContent>
                {chartData.length > 0 ? (
                  <LineChart 
                    data={chartData} 
                    title="Vendas por Dia" 
                  />
                ) : (
                  <div className="flex items-center justify-center h-64">
                    <p className="text-gray-500">Nenhum dado de venda disponível</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Gráfico de vendas por canal */}
            <Card>
              <CardHeader>
                <CardTitle>Vendas por Canal</CardTitle>
              </CardHeader>
              <CardContent>
                {salesByChannelData.length > 0 ? (
                  <PieChart 
                    data={salesByChannelData} 
                    title="Distribuição por Canal" 
                  />
                ) : (
                  <div className="flex items-center justify-center h-64">
                    <p className="text-gray-500">Nenhum dado de canal disponível</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Gráfico de vendas por status */}
            <Card>
              <CardHeader>
                <CardTitle>Vendas por Status</CardTitle>
              </CardHeader>
              <CardContent>
                {salesByStatusData.length > 0 ? (
                  <PieChart 
                    data={salesByStatusData} 
                    title="Distribuição por Status" 
                  />
                ) : (
                  <div className="flex items-center justify-center h-64">
                    <p className="text-gray-500">Nenhum dado de status disponível</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Tabela de Vendas Recentes - Ocupa todo o espaço disponível */}
            <Card className="flex-1 flex flex-col min-h-0">
              <CardHeader className="p-4 border-b">
                <CardTitle className="text-base">Vendas Recentes</CardTitle>
              </CardHeader>
              <CardContent className="p-0 flex-1 overflow-hidden flex flex-col">
                {safeData.recentSales.length > 0 ? (
                  <div className="flex-1 overflow-auto">
                    <table className="w-full divide-y divide-gray-200 text-sm">
                      <colgroup><col className="w-[85px]" /><col className="min-w-[120px] max-w-[180px]" /><col className="w-[110px]" /><col className="w-[90px]" /></colgroup>
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                          <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Valor</th>
                          <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {recentSales.map((sale) => (
                          <tr key={sale.id}>
                            <td className="px-3 py-2 whitespace-nowrap text-gray-900 text-xs text-center">
                              {(() => {
                                try {
                                  const date = new Date(sale.date);
                                  if (isNaN(date.getTime())) return '--/--';
                                  
                                  const day = String(date.getDate()).padStart(2, '0');
                                  const month = String(date.getMonth() + 1).padStart(2, '0');
                                  const hours = String(date.getHours()).padStart(2, '0');
                                  const minutes = String(date.getMinutes()).padStart(2, '0');
                                  
                                  return (
                                    <div className="flex flex-col items-center">
                                      <span className="font-medium">{`${day}/${month}`}</span>
                                      <span className="text-gray-500 text-[11px]">{`${hours}:${minutes}`}</span>
                                    </div>
                                  );
                                } catch (e) {
                                  console.error('Erro ao formatar data:', e);
                                  return '--/--';
                                }
                              })()}
                            </td>
                            <td className="px-3 py-2 whitespace-nowrap text-gray-600 text-xs truncate max-w-[150px]" 
                                title={sale.customer?.trim() || 'Cliente não informado'}>
                              <div className="flex flex-col">
                                <span className="truncate">{sale.customer?.trim() || 'Cliente não informado'}</span>
                                {sale.channel_id && (
                                  <span className="text-[11px] text-gray-400">
                                    {CHANNEL_NAMES[sale.channel_id] || `Canal ${sale.channel_id}`}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-3 py-2 whitespace-nowrap text-right">
                              <div className="flex flex-col items-end">
                                <span className="text-sm font-medium text-gray-900">
                                  {Number(sale.amount).toLocaleString('pt-BR', {
                                    style: 'currency',
                                    currency: 'BRL',
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2
                                  })}
                                </span>
                                {sale.total_discount && sale.total_discount > 0 && (
                                  <span className="text-[11px] text-red-500">
                                    -{Number(sale.total_discount).toLocaleString('pt-BR', {
                                      style: 'currency',
                                      currency: 'BRL',
                                      minimumFractionDigits: 2,
                                      maximumFractionDigits: 2
                                    })}
                                  </span>
                                )}
                                {sale.delivery_fee && sale.delivery_fee > 0 && (
                                  <span className="text-[11px] text-blue-500">
                                    +{Number(sale.delivery_fee).toLocaleString('pt-BR', {
                                      style: 'currency',
                                      currency: 'BRL',
                                      minimumFractionDigits: 2,
                                      maximumFractionDigits: 2
                                    })} entrega
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-2 py-1 whitespace-nowrap">
                              {(() => {
                                const status = (sale.status || '').toUpperCase();
                                let statusInfo: { label: string; bg: string; text: string; icon: string } = {
                                  label: status,
                                  bg: 'bg-gray-100',
                                  text: 'text-gray-800',
                                  icon: '❓' // Ícone padrão
                                };

                                if (status.includes('COMPLETED') || status.includes('PAGO') || status.includes('FINALIZADO')) {
                                  statusInfo = {
                                    label: 'Pago',
                                    bg: 'bg-green-100',
                                    text: 'text-green-800',
                                    icon: '✓'
                                  };
                                } else if (status.includes('PEND') || status.includes('AGUARD')) {
                                  statusInfo = {
                                    label: 'Pendente',
                                    bg: 'bg-yellow-100',
                                    text: 'text-yellow-800',
                                    icon: '⏳'
                                  };
                                } else if (status.includes('CANC') || status.includes('CANCEL')) {
                                  statusInfo = {
                                    label: 'Cancelado',
                                    bg: 'bg-red-100',
                                    text: 'text-red-800',
                                    icon: '✕'
                                  };
                                }

                                return (
                                  <span 
                                    className={`px-2 py-1 inline-flex items-center text-xs font-medium rounded-full ${statusInfo.bg} ${statusInfo.text}`}
                                    title={status}
                                  >
                                    {statusInfo.icon && <span className="mr-1">{statusInfo.icon}</span>}
                                    {statusInfo.label}
                                  </span>
                                );
                              })()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full min-h-[120px]">
                    <p className="text-gray-500 text-xs">Nenhuma venda recente</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
