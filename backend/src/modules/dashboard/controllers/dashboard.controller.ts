import { Controller, Get, Query, UseGuards, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { DashboardService } from '../services/dashboard.service';
import { DashboardFilterDto, TimeRange, GroupBy, OrderStatus } from '../dto/dashboard-filter.dto';
import { DashboardStatsDto } from '../dto/dashboard-stats.dto';
import { 
  SalesSummaryResponseDto, 
  TopProductResponseDto, 
  SalesTrendsResponseDto,
  CustomerMetricsResponseDto 
} from '../dto/dashboard-responses.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

interface DashboardFilterOptions {
  categoryId?: number;
  groupBy?: GroupBy;
}

interface DashboardFilters {
  dateRange?: { 
    from?: string; 
    to?: string; 
  };
  channel?: number;
  status?: string;
  customerName?: string;
  filter?: DashboardFilterOptions;
  timeRange?: TimeRange;
}

@ApiTags('Dashboard')
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get()
  @ApiOperation({ summary: 'Obter estatísticas completas do dashboard' })
  @ApiResponse({ status: 200, description: 'Estatísticas do dashboard', type: DashboardStatsDto })
  async getDashboard(@Query(new ValidationPipe({ transform: true })) query: DashboardFilterDto) {
    console.log('Received dashboard request with query:', query);
    try {
      const filters: DashboardFilters = {
        dateRange: query.startDate || query.endDate ? {
          from: query.startDate,
          to: query.endDate,
        } : undefined,
        channel: query.salesChannelId,
        status: query.status?.length ? query.status[0] : undefined,
        customerName: query.searchTerm,
        timeRange: query.timeRange,
        filter: {
          categoryId: query.categoryId,
          groupBy: query.groupBy
        }
      };
      
      console.log('Processed filters:', filters);

      const result = await this.dashboardService.getDashboardStats(filters);
      console.log('Dashboard response:', result);
      return result;
    } catch (error) {
      console.error('Error in dashboard controller:', error);
      if (error.status) throw error;
      throw new Error('Erro ao buscar estatísticas do dashboard');
    }
  }

  @Get('summary')
  @ApiOperation({ summary: 'Obter resumo das vendas' })
  @ApiResponse({ status: 200, description: 'Resumo das vendas', type: SalesSummaryResponseDto })
  async getSalesSummary(@Query(new ValidationPipe({ transform: true })) filter: DashboardFilterDto) {
    try {
      const filters: DashboardFilters = {
        dateRange: filter.startDate || filter.endDate ? {
          from: filter.startDate,
          to: filter.endDate,
        } : undefined,
        channel: filter.salesChannelId
      };

      if (filter.timeRange) {
        filters.timeRange = filter.timeRange;
      }

      return await this.dashboardService.getDashboardStats(filters);
    } catch (error) {
      if (error.status) throw error;
      throw new Error('Erro ao buscar resumo das vendas');
    }
  }

  @Get('top-products')
  @ApiOperation({ summary: 'Obter produtos mais vendidos' })
  @ApiResponse({ status: 200, description: 'Lista de produtos mais vendidos', type: [TopProductResponseDto] })
  async getTopProducts(@Query(new ValidationPipe({ transform: true })) filter: DashboardFilterDto) {
    try {
      const filters: DashboardFilters = {
        dateRange: filter.startDate || filter.endDate ? {
          from: filter.startDate,
          to: filter.endDate,
        } : undefined
      };

      if (filter.categoryId) {
        filters.filter = { categoryId: filter.categoryId };
      }

      return await this.dashboardService.getDashboardStats(filters);
    } catch (error) {
      if (error.status) throw error;
      throw new Error('Erro ao buscar produtos mais vendidos');
    }
  }

  @Get('sales-trends')
  @ApiOperation({ summary: 'Obter tendências de vendas' })
  @ApiResponse({ status: 200, description: 'Dados de tendências de vendas', type: SalesTrendsResponseDto })
  async getSalesTrends(@Query(new ValidationPipe({ transform: true })) filter: DashboardFilterDto) {
    try {
      const filters: DashboardFilters = {
        dateRange: filter.startDate || filter.endDate ? {
          from: filter.startDate,
          to: filter.endDate,
        } : undefined
      };

      if (filter.groupBy) {
        filters.filter = { groupBy: filter.groupBy };
      }

      return await this.dashboardService.getDashboardStats(filters);
    } catch (error) {
      if (error.status) throw error;
      throw new Error('Erro ao buscar tendências de vendas');
    }
  }

  @Get('customer-metrics')
  @ApiOperation({ summary: 'Obter métricas de clientes' })
  @ApiResponse({ status: 200, description: 'Métricas de clientes', type: CustomerMetricsResponseDto })
  async getCustomerMetrics(@Query(new ValidationPipe({ transform: true })) filter: DashboardFilterDto) {
    try {
      return await this.dashboardService.getDashboardStats({
        dateRange: filter.startDate || filter.endDate ? {
          from: filter.startDate,
          to: filter.endDate,
        } : undefined,
      });
    } catch (error) {
      if (error.status) throw error;
      throw new Error('Erro ao buscar métricas de clientes');
    }
  }
}