import { Controller, Get, Query, UseGuards, ParseDatePipe, HttpException, HttpStatus } from '@nestjs/common';
import { SalesByStatus, SalesByChannel } from '../services/sales-report.service';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { SalesReportService } from '../services/sales-report.service';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('reports')
@Controller('reports/sales')
@UseGuards(AuthGuard('jwt'))
export class SalesReportController {
  constructor(private readonly salesReportService: SalesReportService) {}

  @Get('by-period')
  @ApiOperation({ summary: 'Obter vendas por período' })
  @ApiQuery({ name: 'startDate', required: true, type: Date, description: 'Data inicial (YYYY-MM-DD)' })
  @ApiQuery({ name: 'endDate', required: true, type: Date, description: 'Data final (YYYY-MM-DD)' })
  @ApiResponse({ status: 200, description: 'Lista de vendas no período especificado' })
  @ApiResponse({ status: 400, description: 'Parâmetros inválidos' })
  @ApiResponse({ status: 500, description: 'Erro ao processar a requisição' })
  async getSalesByPeriod(
    @Query('startDate', new ParseDatePipe()) startDate: Date,
    @Query('endDate', new ParseDatePipe()) endDate: Date,
  ) {
    try {
      if (startDate > endDate) {
        throw new HttpException('A data inicial não pode ser maior que a data final', HttpStatus.BAD_REQUEST);
      }
      
      // Adiciona um dia ao endDate para incluir o dia inteiro
      const endOfDay = new Date(endDate);
      endOfDay.setDate(endOfDay.getDate() + 1);
      
      return await this.salesReportService.getSalesByPeriod(startDate, endOfDay);
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Erro ao buscar vendas por período',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('compare')
  @ApiOperation({ summary: 'Comparar períodos (atual vs anterior equivalente)' })
  @ApiQuery({ name: 'startDate', required: true, type: Date, description: 'Data inicial (YYYY-MM-DD)' })
  @ApiQuery({ name: 'endDate', required: true, type: Date, description: 'Data final (YYYY-MM-DD)' })
  async comparePeriods(
    @Query('startDate', new ParseDatePipe()) startDate: Date,
    @Query('endDate', new ParseDatePipe()) endDate: Date,
  ) {
    if (startDate > endDate) {
      throw new HttpException('A data inicial não pode ser maior que a data final', HttpStatus.BAD_REQUEST);
    }

    // período anterior com mesma duração
    const durationMs = endDate.getTime() - startDate.getTime();
    const prevEnd = new Date(startDate.getTime() - 1);
    const prevStart = new Date(prevEnd.getTime() - durationMs);

    return this.salesReportService.comparePeriods({ current: { startDate, endDate }, previous: { startDate: prevStart, endDate: prevEnd } });
  }

  @Get('summary-by-status')
  @ApiOperation({ summary: 'Obter resumo de vendas por status' })
  @ApiResponse({ status: 200, description: 'Resumo de vendas agrupado por status' })
  @ApiResponse({ status: 500, description: 'Erro ao processar a requisição' })
  async getSalesSummaryByStatus(): Promise<SalesByStatus[]> {
    try {
      return await this.salesReportService.getSalesSummaryByStatus();
    } catch (error) {
      throw new HttpException(
        'Erro ao buscar resumo de vendas por status',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('by-channel')
  @ApiOperation({ summary: 'Obter vendas por canal' })
  @ApiResponse({ status: 200, description: 'Vendas agrupadas por canal' })
  @ApiResponse({ status: 500, description: 'Erro ao processar a requisição' })
  async getSalesByChannel(): Promise<SalesByChannel[]> {
    try {
      return await this.salesReportService.getSalesByChannel();
    } catch (error) {
      throw new HttpException(
        'Erro ao buscar vendas por canal',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
