import { DashboardData, DashboardFilters } from '@/types/dashboard';

type ValidationResult = {
  isValid: boolean;
  errors: string[];
};

export const validateDashboardData = (data: unknown): ValidationResult => {
  const errors: string[] = [];
  
  if (!data) {
    return { isValid: false, errors: ['Dados não fornecidos'] };
  }

  if (typeof data !== 'object') {
    return { isValid: false, errors: ['Dados devem ser um objeto'] };
  }

  const dashboardData = data as Record<string, unknown>;

  // Validação básica dos campos numéricos
  const numericFields: Array<keyof DashboardData> = [
    'totalSales',
    'averageTicket',
    'totalRevenue',
    'totalCustomers',
    'conversionRate'
  ];

  numericFields.forEach((field) => {
    const value = dashboardData[field];
    if (typeof value !== 'number' || isNaN(value)) {
      errors.push(`Campo inválido: ${String(field)}`);
    }
  });

  // Validação dos arrays
  const arrayFields: Array<keyof DashboardData> = [
    'recentSales',
    'salesByDay',
    'salesTrend'
  ];

  arrayFields.forEach((field) => {
    const value = dashboardData[field];
    if (!Array.isArray(value)) {
      errors.push(`Campo inválido: ${String(field)} não é um array`);
    }
  });

  // Validação dos objetos
  const objectFields: Array<keyof DashboardData> = [
    'salesByChannel',
    'salesByStatus'
  ];

  objectFields.forEach((field) => {
    const value = dashboardData[field];
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
      errors.push(`Campo inválido: ${String(field)} não é um objeto`);
    }
  });

  return {
    isValid: errors.length === 0,
    errors
  };
};

export const validateFilters = (filters: any): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!filters) {
    return { isValid: false, errors: ['Filtros não fornecidos'] };
  }

  // Validação do dateRange
  if (filters.dateRange) {
    if (!filters.dateRange.from || !filters.dateRange.to) {
      errors.push('As datas de início e fim são obrigatórias');
    } else {
      const from = new Date(filters.dateRange.from);
      const to = new Date(filters.dateRange.to);
      
      if (isNaN(from.getTime()) || isNaN(to.getTime())) {
        errors.push('Formato de data inválido');
      } else if (from > to) {
        errors.push('A data de início deve ser anterior à data de término');
      }
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};
