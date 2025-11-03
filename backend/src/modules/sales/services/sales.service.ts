import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, getRepository, Between, In, MoreThanOrEqual, LessThanOrEqual } from 'typeorm';
import { Sale } from '../entities/sale.entity';
import { Product } from '../entities/product.entity';
import { Category } from '../entities/category.entity';
import { ProductAnalysisDto } from '../dto/product-analysis.dto';
import { ProductAnalysisResponseDto, ProductAnalysisItemDto } from '../dto/product-analysis-response.dto';

@Injectable()
export class SalesService {
  constructor(
    @InjectRepository(Sale)
    private salesRepository: Repository<Sale>,
  ) {}

  async findAll(): Promise<Sale[]> {
    return this.salesRepository.find();
  }

  async remove(id: number): Promise<void> {
    await this.salesRepository.delete(id);
  }

  async analyzeProducts(filters: ProductAnalysisDto): Promise<ProductAnalysisResponseDto> {
    const {
      startDate,
      endDate,
      channelIds,
      categoryIds,
      dayOfWeek,
      startHour,
      endHour,
      orderBy = 'quantity',
      orderDirection = 'DESC',
      limit = 10
    } = filters;

    // Converter strings de data para objetos Date
    const startDateTime = new Date(startDate);
    const endDateTime = new Date(endDate);
    endDateTime.setHours(23, 59, 59, 999);

    // Construir a query base
    const query = this.salesRepository
      .createQueryBuilder('sale')
      .innerJoin('sale.items', 'item')
      .innerJoin('item.product', 'product')
      .innerJoin('product.category', 'category')
      .select([
        'product.id as productId',
        'product.name as productName',
        'category.id as categoryId',
        'category.name as categoryName',
        'SUM(item.quantity) as quantity',
        'SUM(item.quantity * item.unit_price) as revenue'
      ])
      .where('sale.created_at BETWEEN :startDate AND :endDate', {
        startDate: startDateTime,
        endDate: endDateTime
      })
      .andWhere('sale.sale_status_desc = :status', { status: 'COMPLETED' })
      .groupBy('product.id, category.id')
      .orderBy(orderBy, orderDirection)
      .limit(limit);

    // Aplicar filtros opcionais
    if (channelIds && channelIds.length > 0) {
      query.andWhere('sale.channel_id IN (:...channelIds)', { channelIds });
    }

    if (categoryIds && categoryIds.length > 0) {
      query.andWhere('product.category_id IN (:...categoryIds)', { categoryIds });
    }

    if (dayOfWeek !== undefined) {
      // PostgreSQL usa 0-6 para domingo-sábado
      query.andWhere(`EXTRACT(DOW FROM sale.created_at) = :dayOfWeek`, { dayOfWeek });
    }

    if (startHour !== undefined) {
      query.andWhere(`EXTRACT(HOUR FROM sale.created_at) >= :startHour`, { startHour });
    }

    if (endHour !== undefined) {
      query.andWhere(`EXTRACT(HOUR FROM sale.created_at) <= :endHour`, { endHour });
    }

    // Executar a consulta
    const products = await query.getRawMany();

    // Calcular totais
    const totalQuantity = products.reduce((sum, p) => sum + parseFloat(p.quantity), 0);
    const totalRevenue = products.reduce((sum, p) => sum + parseFloat(p.revenue), 0);
    const averageTicket = totalQuantity > 0 ? totalRevenue / totalQuantity : 0;

    // Mapear os resultados para o DTO de resposta
    const productItems: ProductAnalysisItemDto[] = products.map(p => ({
      productId: p.productId,
      productName: p.productName,
      categoryId: p.categoryId,
      categoryName: p.categoryName,
      quantity: parseFloat(p.quantity),
      revenue: parseFloat(p.revenue),
      averageTicket: parseFloat(p.quantity) > 0 
        ? parseFloat(p.revenue) / parseFloat(p.quantity) 
        : 0
    }));

    // Construir o objeto de resposta
    const response: ProductAnalysisResponseDto = {
      startDate: startDateTime,
      endDate: endDateTime,
      filters: {
        channelIds,
        categoryIds,
        dayOfWeek,
        startHour,
        endHour,
        orderBy,
        orderDirection,
        limit
      },
      products: productItems,
      summary: {
        totalProducts: productItems.length,
        totalQuantity,
        totalRevenue,
        averageTicket
      }
    };

    return response;
  }

  async findOne(id: number): Promise<Sale | null> {
    return this.salesRepository.findOne({ where: { id } });
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<Sale[]> {
    console.log('=== INÍCIO DA EXECUÇÃO DE findByDateRange ===');
    console.log('Parâmetros recebidos:', { startDate, endDate });
    
    try {
      console.log('Buscando vendas no período:', {
        startDate,
        endDate,
        startDateISO: startDate?.toISOString?.(),
        endDateISO: endDate?.toISOString?.(),
        startDateType: typeof startDate,
        endDateType: typeof endDate
      });

      // Verificar se as datas são válidas
      if (!(startDate instanceof Date) || !(endDate instanceof Date) || 
          isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        const error = new Error(`Datas inválidas fornecidas. startDate: ${startDate}, endDate: ${endDate}`);
        console.error('Erro de validação:', error);
        throw error;
      }

      // Ajustar o final do dia para incluir todo o último dia
      const endOfDay = new Date(endDate);
      endOfDay.setHours(23, 59, 59, 999);

      // Verificar a contagem de registros primeiro
      console.log('Executando contagem de registros...');
      const count = await this.salesRepository
        .createQueryBuilder('sale')
        .where('sale.created_at BETWEEN :startDate AND :endDate', {
          startDate: startDate,
          endDate: endDate
        })
        .getCount()
        .catch(error => {
          console.error('Erro ao contar registros:', error);
          throw error;
        });

      console.log(`Encontradas ${count} vendas no período de ${startDate.toISOString()} até ${endDate.toISOString()}`);

      // Buscar os dados com paginação para evitar sobrecarga
      console.log('Executando consulta para buscar os dados...');
      const query = this.salesRepository
        .createQueryBuilder('sale')
        .where('sale.created_at BETWEEN :startDate AND :endDate', {
          startDate: startDate,
          endDate: endDate
        })
        .orderBy('sale.created_at', 'ASC')
        .take(1000); // Limitar a 1000 registros por vez
      
      console.log('SQL gerado:', query.getSql());
      console.log('Parâmetros:', query.getParameters());
      
      const sales = await query.getMany().catch(error => {
        console.error('Erro ao buscar vendas:', error);
        throw error;
      });

      console.log(`Retornando ${sales.length} vendas`);
      
      console.log(`Consulta concluída com sucesso. Retornando ${sales.length} vendas.`);
      return sales;
    } catch (error) {
      console.error('ERRO EM findByDateRange:', {
        message: error.message,
        name: error.name,
        stack: error.stack,
        startDate: startDate?.toISOString?.(),
        endDate: endDate?.toISOString?.(),
        startDateType: typeof startDate,
        endDateType: typeof endDate,
        error: JSON.stringify(error, Object.getOwnPropertyNames(error))
      });
      throw new Error(`Falha ao buscar vendas por período: ${error.message}`);
    }
  }

  async findByStore(storeId: number): Promise<Sale[]> {
    return this.salesRepository.find({ where: { storeId } });
  }

  async findByChannel(channelId: number): Promise<Sale[]> {
    return this.salesRepository.find({ where: { channelId } });
  }

  async findByStatus(status: string): Promise<Sale[]> {
    return this.findByStatusPaginated(status, 1, 1000).then(([data]) => data);
  }

  async findByStatusPaginated(
    status: string, 
    page: number = 1, 
    limit: number = 10
  ): Promise<[Sale[], number]> {
    try {
      console.log(`Buscando vendas com status: "${status}" (página ${page}, limite ${limit})`);
      
      const skip = (page - 1) * limit;
      
      const [results, total] = await this.salesRepository
        .createQueryBuilder('sale')
        .where('LOWER(sale.sale_status_desc) = LOWER(:status)', { status })
        .orderBy('sale.created_at', 'DESC')
        .skip(skip)
        .take(limit)
        .getManyAndCount();
      
      console.log(`Total de registros: ${total}, Retornando: ${results.length}`);
      
      return [results, total];
    } catch (error) {
      console.error('Erro ao buscar vendas por status:', error);
      throw error;
    }
  }
}