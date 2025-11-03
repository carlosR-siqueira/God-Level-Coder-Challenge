import { Controller, Get, Param, Query, UseGuards, HttpStatus, HttpException, Post, Body, ValidationPipe } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { 
  ApiBearerAuth, 
  ApiTags, 
  ApiOperation, 
  ApiQuery, 
  ApiResponse,
  ApiParam,
  ApiOkResponse
} from '@nestjs/swagger';
import { SalesService } from '../services/sales.service';
import { Sale } from '../entities/sale.entity';
import { ProductAnalysisDto } from '../dto/product-analysis.dto';
import { ProductAnalysisResponseDto } from '../dto/product-analysis-response.dto';

@ApiTags('sales')
@Controller('sales')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas as vendas', description: 'Retorna uma lista com todas as vendas cadastradas no sistema.' })
  @ApiOkResponse({ 
    description: 'Lista de vendas retornada com sucesso',
    type: [Sale]
  })
  @ApiResponse({ 
    status: HttpStatus.INTERNAL_SERVER_ERROR, 
    description: 'Ocorreu um erro ao buscar as vendas' 
  })
  async findAll(): Promise<Sale[]> {
    try {
      return await this.salesService.findAll();
    } catch (error) {
      throw new HttpException(
        'Erro ao buscar vendas',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  // Rota estática deve vir antes das rotas com parâmetros
  @Get('date-range')
  @ApiOperation({ summary: 'Buscar vendas por intervalo de dados' })
  @ApiQuery({ name: 'startDate', required: true, type: String, example: '2023-01-01', description: 'Data inicial (YYYY-MM-DD)' })
  @ApiQuery({ name: 'endDate', required: true, type: String, example: '2023-12-31', description: 'Data final (YYYY-MM-DD)' })
  @ApiResponse({ status: 200, description: 'Lista de vendas no período' })
  @ApiResponse({ status: 400, description: 'Parâmetros inválidos' })
  @ApiResponse({ status: 500, description: 'Erro ao processar a requisição' })
  async findByDateRange(
    @Query('startDate') startDateStr: string,
    @Query('endDate') endDateStr: string,
  ): Promise<Sale[]> {
    console.log('Recebida requisição para /sales/date-range', { startDateStr, endDateStr });
    
    try {
      // Converter strings de data para objetos Date
      console.log('Convertendo datas...');
      const startDate = new Date(startDateStr);
      const endDate = new Date(endDateStr);

      console.log('Datas convertidas:', { startDate, endDate });

      // Validar datas
      if (!startDateStr || !endDateStr) {
        const error = new Error('As datas de início e fim são obrigatórias');
        console.error('Erro de validação de data:', error);
        throw error;
      }

      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        const error = new Error('Formato de data inválido. Use YYYY-MM-DD');
        console.error('Erro de validação de data:', error);
        throw error;
      }

      // Validar intervalo
      if (startDate > endDate) {
        const error = new Error('A data inicial não pode ser maior que a data final');
        console.error('Erro de validação de data:', error);
        throw error;
      }

      // Garantir que a data final inclua todo o dia
      endDate.setHours(23, 59, 59, 999);
      console.log('Datas finais ajustadas:', { startDate, endDate });

      console.log('Chamando salesService.findByDateRange...');
      const result = await this.salesService.findByDateRange(startDate, endDate);
      console.log('Resultado recebido do serviço, quantidade de itens:', result?.length || 0);
      
      return result;
    } catch (error) {
      console.error('Erro no controlador findByDateRange:', error);
      throw error; // O NestJS irá lidar com o erro e retornar a resposta apropriada
    }
  }

  @Get('store/:storeId')
  @ApiOperation({ summary: 'Buscar vendas por loja', description: 'Retorna todas as vendas associadas a uma loja específica.' })
  @ApiParam({ name: 'storeId', description: 'ID da loja', type: Number })
  @ApiOkResponse({ 
    description: 'Vendas da loja retornadas com sucesso',
    type: [Sale]
  })
  @ApiResponse({ 
    status: HttpStatus.BAD_REQUEST, 
    description: 'ID da loja inválido' 
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'Nenhuma venda encontrada para esta loja' 
  })
  async findByStore(@Param('storeId') storeId: string): Promise<Sale[]> {
    const parsedId = +storeId;
    if (isNaN(parsedId)) {
      throw new HttpException('ID da loja inválido', HttpStatus.BAD_REQUEST);
    }
    
    const sales = await this.salesService.findByStore(parsedId);
    if (!sales || sales.length === 0) {
      throw new HttpException(
        'Nenhuma venda encontrada para esta loja',
        HttpStatus.NOT_FOUND
      );
    }
    
    return sales;
  }

  @Get('channel/:channelId')
  @ApiOperation({ summary: 'Buscar vendas por canal', description: 'Retorna todas as vendas associadas a um canal de venda específico.' })
  @ApiParam({ name: 'channelId', description: 'ID do canal de venda', type: Number })
  @ApiOkResponse({ 
    description: 'Vendas do canal retornadas com sucesso',
    type: [Sale]
  })
  @ApiResponse({ 
    status: HttpStatus.BAD_REQUEST, 
    description: 'ID do canal inválido' 
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'Nenhuma venda encontrada para este canal' 
  })
  async findByChannel(@Param('channelId') channelId: string): Promise<Sale[]> {
    const parsedId = +channelId;
    if (isNaN(parsedId)) {
      throw new HttpException('ID do canal inválido', HttpStatus.BAD_REQUEST);
    }
    
    const sales = await this.salesService.findByChannel(parsedId);
    if (!sales || sales.length === 0) {
      throw new HttpException(
        'Nenhuma venda encontrada para este canal',
        HttpStatus.NOT_FOUND
      );
    }
    
    return sales;
  }
  
  @Get(':id')
  @ApiOperation({ summary: 'Buscar venda por ID', description: 'Retorna os detalhes de uma venda específica.' })
  @ApiParam({ name: 'id', description: 'ID da venda', type: Number })
  @ApiOkResponse({ 
    description: 'Venda encontrada com sucesso',
    type: Sale
  })
  @ApiResponse({ 
    status: HttpStatus.BAD_REQUEST, 
    description: 'ID inválido' 
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'Venda não encontrada' 
  })
  async findOne(@Param('id') id: string): Promise<Sale> {
    const parsedId = +id;
    if (isNaN(parsedId)) {
      throw new HttpException('ID inválido', HttpStatus.BAD_REQUEST);
    }
    
    const sale = await this.salesService.findOne(parsedId);
    if (!sale) {
      throw new HttpException('Venda não encontrada', HttpStatus.NOT_FOUND);
    }
    
    return sale;
  }

  @Get('status/:status')
  @ApiOperation({ summary: 'Buscar vendas por status', description: 'Retorna todas as vendas com um status específico.' })
  @ApiParam({ 
    name: 'status', 
    description: 'Status da venda', 
    enum: ['pendente', 'pago', 'cancelado', 'entregue', 'em_andamento'],
    example: 'pago'
  })
  @ApiOkResponse({ 
    description: 'Vendas encontradas com sucesso',
    type: [Sale]
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'Nenhuma venda encontrada com este status' 
  })
  async findByStatus(@Param('status') status: string): Promise<Sale[]> {
    const sales = await this.salesService.findByStatus(status);
    if (!sales || sales.length === 0) {
      throw new HttpException(
        `Nenhuma venda encontrada com o status '${status}'`,
        HttpStatus.NOT_FOUND
      );
    }
    return sales;
  }

  @Get('status/:status/paginated')
  @ApiOperation({ 
    summary: 'Listar vendas por status com paginação', 
    description: 'Retorna as vendas de um status específico com suporte a paginação.' 
  })
  @ApiParam({ 
    name: 'status', 
    description: 'Status da venda', 
    enum: ['pendente', 'pago', 'cancelado', 'entregue', 'em_andamento'],
    example: 'pago'
  })
  @ApiQuery({ 
    name: 'page', 
    required: false, 
    type: Number, 
    description: 'Número da página (padrão: 1)',
    example: 1
  })
  @ApiQuery({ 
    name: 'limit', 
    required: false, 
    type: Number, 
    description: 'Quantidade de itens por página (padrão: 10, máximo: 100)',
    example: 10
  })
  @ApiOkResponse({ 
    description: 'Vendas encontradas com sucesso',
    schema: {
      type: 'object',
      properties: {
        data: { type: 'array', items: { $ref: '#/components/schemas/Sale' } },
        total: { type: 'number', example: 1 },
        page: { type: 'number', example: 1 },
        limit: { type: 'number', example: 10 },
        totalPages: { type: 'number', example: 1 }
      }
    }
  })
  @ApiResponse({ 
    status: HttpStatus.BAD_REQUEST, 
    description: 'Parâmetros de paginação inválidos' 
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'Nenhuma venda encontrada com este status' 
  })
  async findByStatusPaginated(
    @Param('status') status: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10
  ) {
    // Validar parâmetros de paginação
    if (isNaN(page) || page < 1) {
      throw new HttpException('Número da página inválido', HttpStatus.BAD_REQUEST);
    }
    
    if (isNaN(limit) || limit < 1 || limit > 100) {
      throw new HttpException('Limite por página deve estar entre 1 e 100', HttpStatus.BAD_REQUEST);
    }
    
    const [data, total] = await this.salesService.findByStatusPaginated(
      status,
      page,
      limit
    );
    
    if (!data || data.length === 0) {
      throw new HttpException(
        `Nenhuma venda encontrada com o status '${status}'`,
        HttpStatus.NOT_FOUND
      );
    }
    
    return {
      data,
      total,
      page,
      totalPages: Math.ceil(total / limit)
    };
  }

  @Post('products/analysis')
  @ApiOperation({ 
    summary: 'Analisar produtos mais vendidos',
    description: 'Retorna uma análise dos produtos mais vendidos com base nos filtros fornecidos.'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Análise de produtos retornada com sucesso',
    type: ProductAnalysisResponseDto
  })
  @ApiResponse({ 
    status: 400, 
    description: 'Parâmetros inválidos' 
  })
  @ApiResponse({ 
    status: 500, 
    description: 'Erro ao processar a análise' 
  })
  async analyzeProducts(
    @Body(new ValidationPipe({ transform: true })) filters: ProductAnalysisDto
  ): Promise<ProductAnalysisResponseDto> {
    try {
      return await this.salesService.analyzeProducts(filters);
    } catch (error) {
      console.error('Erro ao analisar produtos:', error);
      throw new HttpException(
        'Erro ao processar a análise de produtos',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }
}