import { format, isValid } from 'date-fns';
import { ptBR } from 'date-fns/locale';

type DateInput = Date | string | number | null | undefined;

export const formatDate = (date: DateInput, formatStr = 'dd/MM/yyyy'): string => {
  try {
    if (!date) return '';
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    if (!isValid(dateObj)) return 'Data inválida';
    
    // Format the date with the locale
    return format(dateObj, formatStr, { locale: ptBR });
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Erro ao formatar data';
  }
};

export const formatDateTime = (date: DateInput): string => {
  return formatDate(date, 'dd/MM/yyyy HH:mm');
};

export const formatMonthYear = (date: DateInput): string => {
  return formatDate(date, 'MM/yyyy');
};

export const formatCurrency = (value: number | string): string => {
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(numValue)) {
    console.warn('Valor inválido para formatação monetária:', value);
    return 'R$ 0,00';
  }
  
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(numValue);
};
