export interface DashboardData {
  totalSales: number;
  averageTicket: number;
  totalRevenue: number;
  totalCustomers: number;
  conversionRate: number;
  recentSales: Array<{
    id: string;
    customer: string;
    amount: number;
    status: 'pending' | 'processing' | 'completed' | 'failed';
    date: string;
  }>;
  salesByDay: Array<{
    date: string;
    sales: number;
  }>;
  salesByChannel: {
    [key: string]: number;
  };
  salesByStatus: {
    [key: string]: number;
  };
  salesTrend: Array<{
    date: string;
    value: number;
  }>;
}

export interface DashboardFilters {
  dateRange?: {
    from: Date;
    to: Date;
  };
  channel?: string;
  status?: string;
}
