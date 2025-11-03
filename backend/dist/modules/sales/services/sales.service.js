"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const sale_entity_1 = require("../entities/sale.entity");
let SalesService = class SalesService {
    constructor(salesRepository) {
        this.salesRepository = salesRepository;
    }
    async findAll() {
        return this.salesRepository.find();
    }
    async remove(id) {
        await this.salesRepository.delete(id);
    }
    async analyzeProducts(filters) {
        const { startDate, endDate, channelIds, categoryIds, dayOfWeek, startHour, endHour, orderBy = 'quantity', orderDirection = 'DESC', limit = 10 } = filters;
        const startDateTime = new Date(startDate);
        const endDateTime = new Date(endDate);
        endDateTime.setHours(23, 59, 59, 999);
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
        if (channelIds && channelIds.length > 0) {
            query.andWhere('sale.channel_id IN (:...channelIds)', { channelIds });
        }
        if (categoryIds && categoryIds.length > 0) {
            query.andWhere('product.category_id IN (:...categoryIds)', { categoryIds });
        }
        if (dayOfWeek !== undefined) {
            query.andWhere(`EXTRACT(DOW FROM sale.created_at) = :dayOfWeek`, { dayOfWeek });
        }
        if (startHour !== undefined) {
            query.andWhere(`EXTRACT(HOUR FROM sale.created_at) >= :startHour`, { startHour });
        }
        if (endHour !== undefined) {
            query.andWhere(`EXTRACT(HOUR FROM sale.created_at) <= :endHour`, { endHour });
        }
        const products = await query.getRawMany();
        const totalQuantity = products.reduce((sum, p) => sum + parseFloat(p.quantity), 0);
        const totalRevenue = products.reduce((sum, p) => sum + parseFloat(p.revenue), 0);
        const averageTicket = totalQuantity > 0 ? totalRevenue / totalQuantity : 0;
        const productItems = products.map(p => ({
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
        const response = {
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
    async findOne(id) {
        return this.salesRepository.findOne({ where: { id } });
    }
    async findByDateRange(startDate, endDate) {
        var _a, _b, _c, _d;
        console.log('=== INÍCIO DA EXECUÇÃO DE findByDateRange ===');
        console.log('Parâmetros recebidos:', { startDate, endDate });
        try {
            console.log('Buscando vendas no período:', {
                startDate,
                endDate,
                startDateISO: (_a = startDate === null || startDate === void 0 ? void 0 : startDate.toISOString) === null || _a === void 0 ? void 0 : _a.call(startDate),
                endDateISO: (_b = endDate === null || endDate === void 0 ? void 0 : endDate.toISOString) === null || _b === void 0 ? void 0 : _b.call(endDate),
                startDateType: typeof startDate,
                endDateType: typeof endDate
            });
            if (!(startDate instanceof Date) || !(endDate instanceof Date) ||
                isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
                const error = new Error(`Datas inválidas fornecidas. startDate: ${startDate}, endDate: ${endDate}`);
                console.error('Erro de validação:', error);
                throw error;
            }
            const endOfDay = new Date(endDate);
            endOfDay.setHours(23, 59, 59, 999);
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
            console.log('Executando consulta para buscar os dados...');
            const query = this.salesRepository
                .createQueryBuilder('sale')
                .where('sale.created_at BETWEEN :startDate AND :endDate', {
                startDate: startDate,
                endDate: endDate
            })
                .orderBy('sale.created_at', 'ASC')
                .take(1000);
            console.log('SQL gerado:', query.getSql());
            console.log('Parâmetros:', query.getParameters());
            const sales = await query.getMany().catch(error => {
                console.error('Erro ao buscar vendas:', error);
                throw error;
            });
            console.log(`Retornando ${sales.length} vendas`);
            console.log(`Consulta concluída com sucesso. Retornando ${sales.length} vendas.`);
            return sales;
        }
        catch (error) {
            console.error('ERRO EM findByDateRange:', {
                message: error.message,
                name: error.name,
                stack: error.stack,
                startDate: (_c = startDate === null || startDate === void 0 ? void 0 : startDate.toISOString) === null || _c === void 0 ? void 0 : _c.call(startDate),
                endDate: (_d = endDate === null || endDate === void 0 ? void 0 : endDate.toISOString) === null || _d === void 0 ? void 0 : _d.call(endDate),
                startDateType: typeof startDate,
                endDateType: typeof endDate,
                error: JSON.stringify(error, Object.getOwnPropertyNames(error))
            });
            throw new Error(`Falha ao buscar vendas por período: ${error.message}`);
        }
    }
    async findByStore(storeId) {
        return this.salesRepository.find({ where: { storeId } });
    }
    async findByChannel(channelId) {
        return this.salesRepository.find({ where: { channelId } });
    }
    async findByStatus(status) {
        return this.findByStatusPaginated(status, 1, 1000).then(([data]) => data);
    }
    async findByStatusPaginated(status, page = 1, limit = 10) {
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
        }
        catch (error) {
            console.error('Erro ao buscar vendas por status:', error);
            throw error;
        }
    }
};
exports.SalesService = SalesService;
exports.SalesService = SalesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(sale_entity_1.Sale)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SalesService);
//# sourceMappingURL=sales.service.js.map