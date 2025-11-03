import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SalesService } from '../../../src/modules/sales/services/sales.service';
import { Sale } from '../../../src/modules/sales/entities/sale.entity';

describe('SalesService', () => {
  let service: SalesService;
  let salesRepository: Repository<Sale>;

  const createMockSale = (overrides: Partial<Sale> = {}): Sale => {
    const sale = new Sale();
    
    // Preenche todas as propriedades obrigatórias
    sale.id = 1;
    sale.storeId = 1;
    sale.subBrandId = 1;
    sale.customerId = 1;
    sale.channelId = 1;
    sale.codSale1 = 'SALE-001';
    sale.codSale2 = 'ORDER-001';
    sale.customerName = 'Cliente Teste';
    sale.saleStatusDesc = 'Concluída';
    sale.totalAmountItems = 100.50;
    sale.totalDiscount = 10.00;
    sale.totalIncrease = 5.00;
    sale.deliveryFee = 15.00;
    sale.serviceTaxFee = 5.00;
    sale.totalAmount = 115.50; // totalAmountItems - totalDiscount + totalIncrease + deliveryFee + serviceTaxFee
    sale.valuePaid = 115.50;
    sale.productionSeconds = 900; // 15 minutos
    sale.deliverySeconds = 1800; // 30 minutos
    sale.peopleQuantity = 2;
    sale.discountReason = 'Promoção especial';
    sale.increaseReason = 'Taxa de entrega';
    sale.origin = 'APP';
    sale.createdAt = new Date('2025-10-30T10:00:00Z');

    // Aplica as sobrescritas
    return Object.assign(sale, overrides);
  };

  const mockSales: Sale[] = [
    createMockSale(),
    (() => {
      const sale = createMockSale();
      sale.id = 2;
      sale.totalAmountItems = 75.25;
      sale.totalAmount = 90.25;
      sale.valuePaid = 90.25;
      sale.saleStatusDesc = 'Pendente';
      sale.codSale1 = 'SALE-002';
      return sale;
    })(),
    (() => {
      const sale = createMockSale();
      sale.id = 3;
      sale.totalAmountItems = 150.75;
      sale.totalAmount = 165.75;
      sale.valuePaid = 0;
      sale.saleStatusDesc = 'Cancelada';
      sale.codSale1 = 'SALE-003';
      sale.discountReason = 'Cancelamento';
      sale.increaseReason = 'N/A';
      return sale;
    })()
  ];
  
  // Adiciona a propriedade total para compatibilidade com o código existente
  mockSales.forEach(sale => {
    (sale as any).total = sale.totalAmount;
    // Garante que as datas sejam instâncias de Date
    if (sale.createdAt && !(sale.createdAt instanceof Date)) {
      sale.createdAt = new Date(sale.createdAt);
    }
  });

  let mockQueryBuilder: any;
  
  // Função auxiliar para criar um mock de QueryBuilder
  const createQueryBuilder = () => {
    const qb: any = {};
    let currentParameters: Record<string, any> = {};
    
    // Métodos que retornam o próprio QueryBuilder para encadeamento
    const methods = [
      'where', 'andWhere', 'orWhere', 'orderBy', 'skip', 'take', 'select', 
      'addSelect', 'leftJoin', 'leftJoinAndSelect', 'innerJoin', 'innerJoinAndSelect',
      'groupBy', 'addGroupBy', 'having', 'andHaving', 'offset', 'limit', 'cache',
      'setLock', 'setParameter', 'setParameters', 'setCache'
    ];
    
    // Adiciona todos os métodos de encadeamento
    methods.forEach(method => {
      qb[method] = jest.fn().mockImplementation((...args) => {
        // Se for um método que define parâmetros, armazenamos os valores
        if (method === 'where' || method === 'andWhere') {
          const params = args[1] || {};
          currentParameters = { ...currentParameters, ...params };
        } else if (method === 'setParameter' || method === 'setParameters') {
          const params = method === 'setParameter' 
            ? { [args[0]]: args[1] } 
            : args[0];
          currentParameters = { ...currentParameters, ...params };
        }
        return qb;
      });
    });
    
    // Métodos que retornam promessas
    qb.getMany = jest.fn().mockResolvedValue(mockSales);
    qb.getManyAndCount = jest.fn().mockResolvedValue([mockSales, mockSales.length]);
    qb.getCount = jest.fn().mockResolvedValue(mockSales.length);
    qb.getRawMany = jest.fn().mockResolvedValue(mockSales);
    qb.getRawOne = jest.fn().mockResolvedValue(mockSales[0]);
    qb.getOne = jest.fn().mockResolvedValue(mockSales[0]);
    
    // Métodos adicionais necessários
    qb.getSql = jest.fn().mockReturnValue('MOCKED SQL QUERY');
    qb.getParameters = jest.fn().mockImplementation(() => ({ ...currentParameters }));
    qb.getQuery = jest.fn().mockReturnValue('MOCKED QUERY');
    qb.getRawQuery = jest.fn().mockReturnValue('MOCKED RAW QUERY');
    
    return qb;
  };
  
  beforeEach(async () => {
    // Cria um novo mock do QueryBuilder para cada teste
    mockQueryBuilder = createQueryBuilder();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SalesService,
        {
          provide: getRepositoryToken(Sale),
          useValue: {
            find: jest.fn().mockResolvedValue(mockSales),
            findOne: jest.fn().mockResolvedValue(mockSales[0]),
            createQueryBuilder: jest.fn(() => mockQueryBuilder),
          },
        },
      ],
    }).compile();

    service = module.get<SalesService>(SalesService);
    salesRepository = module.get<Repository<Sale>>(getRepositoryToken(Sale));
  });

  it('deve estar definido', () => {
    expect(service).toBeDefined();
    expect(salesRepository).toBeDefined();
  });

  describe('findAll', () => {
    it('deve retornar um array de vendas', async () => {
      const result = await service.findAll();
      expect(result).toEqual(mockSales);
      expect(salesRepository.find).toHaveBeenCalledTimes(1);
    });
  });

  describe('findOne', () => {
    it('deve retornar uma venda pelo ID', async () => {
      const result = await service.findOne(1);
const expectedSale = mockSales[0];
      expect(result).toEqual(expect.objectContaining({
        id: expectedSale.id,
        codSale1: expectedSale.codSale1,
        saleStatusDesc: expectedSale.saleStatusDesc,
        totalAmount: expectedSale.totalAmount
      }));
      expect(salesRepository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    });

    it('deve retornar null quando a venda não for encontrada', async () => {
      jest.spyOn(salesRepository, 'findOne').mockResolvedValueOnce(null);
      const result = await service.findOne(999);
      expect(result).toBeNull();
    });
  });

  describe('findByDateRange', () => {
    const startDate = new Date('2025-10-01T00:00:00Z');
    const endDate = new Date('2025-10-31T23:59:59Z');

    it('deve retornar vendas dentro do intervalo de datas', async () => {
      // Configura os mocks específicos para este teste
      mockQueryBuilder.getCount.mockResolvedValueOnce(mockSales.length);
      mockQueryBuilder.getMany.mockResolvedValueOnce(mockSales);
      
      // Garante que o createQueryBuilder retorne nosso mock
      (salesRepository.createQueryBuilder as jest.Mock).mockReturnValue(mockQueryBuilder);
      
      const result = await service.findByDateRange(startDate, endDate);
      
      // Verifica se o resultado é um array com os dados esperados
      expect(Array.isArray(result)).toBe(true);
      expect(result).toEqual(mockSales);
      
      // Verifica se o método createQueryBuilder foi chamado corretamente
      expect(salesRepository.createQueryBuilder).toHaveBeenCalledWith('sale');
      
      // Verifica se os métodos do QueryBuilder foram chamados com os parâmetros corretos
      expect(mockQueryBuilder.where).toHaveBeenCalledWith(
        'sale.created_at BETWEEN :startDate AND :endDate', 
        { startDate, endDate }
      );
      expect(mockQueryBuilder.orderBy).toHaveBeenCalledWith('sale.created_at', 'ASC');
      expect(mockQueryBuilder.take).toHaveBeenCalledWith(1000);
      
      // Verifica se os métodos de depuração foram chamados
      expect(mockQueryBuilder.getSql).toHaveBeenCalled();
      expect(mockQueryBuilder.getParameters).toHaveBeenCalled();
    });

    it('deve lançar um erro para datas inválidas', async () => {
      const invalidDate = new Date('invalid-date');
      await expect(service.findByDateRange(invalidDate, endDate)).rejects.toThrow();
    });
  });

  describe('findByStatusPaginated', () => {
    const status = 'completed';
    const page = 1;
    const limit = 10;

    it('deve retornar vendas paginadas por status', async () => {
      // Configura o mock para getManyAndCount retornar o formato esperado
      const expectedData = [mockSales, mockSales.length];
      mockQueryBuilder.getManyAndCount.mockResolvedValueOnce(expectedData);
      
      // Garante que o createQueryBuilder retorne nosso mock
      (salesRepository.createQueryBuilder as jest.Mock).mockReturnValue(mockQueryBuilder);
      
      const result = await service.findByStatusPaginated(status, page, limit);

      // Verifica se o resultado é o esperado
      expect(result).toEqual(expectedData);
      
      // Verifica se os métodos foram chamados corretamente
      expect(salesRepository.createQueryBuilder).toHaveBeenCalledWith('sale');
      expect(mockQueryBuilder.where).toHaveBeenCalledWith(
        'LOWER(sale.sale_status_desc) = LOWER(:status)', 
        { status }
      );
      expect(mockQueryBuilder.orderBy).toHaveBeenCalledWith('sale.created_at', 'DESC');
      expect(mockQueryBuilder.skip).toHaveBeenCalledWith((page - 1) * limit);
      expect(mockQueryBuilder.take).toHaveBeenCalledWith(limit);
      expect(mockQueryBuilder.getManyAndCount).toHaveBeenCalled();
    });
  });
});
