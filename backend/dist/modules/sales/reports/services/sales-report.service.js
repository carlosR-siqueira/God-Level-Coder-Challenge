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
exports.SalesReportService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const sale_entity_1 = require("../../../sales/entities/sale.entity");
let SalesReportService = class SalesReportService {
    constructor(salesRepository) {
        this.salesRepository = salesRepository;
    }
    async listRecentSales(limit = 10) {
        try {
            console.log(`Buscando ${limit} vendas mais recentes`);
            const sales = await this.salesRepository.find({
                order: { createdAt: 'DESC' },
                take: limit,
                relations: ['items', 'customer', 'channel']
            });
            console.log(`Encontradas ${sales.length} vendas`);
            return sales;
        }
        catch (error) {
            console.error('Erro ao buscar vendas recentes:', error);
            throw error;
        }
    }
    async getSalesByPeriod(startDate, endDate) {
        try {
            console.log('Buscando vendas no período:', {
                startDate: startDate.toISOString().split('T')[0],
                endDate: endDate.toISOString().split('T')[0]
            });
            const hasSales = await this.salesRepository.count() > 0;
            console.log('Existem vendas no banco?', hasSales);
            if (!hasSales) {
                console.log('Nenhuma venda encontrada no banco de dados');
                return [];
            }
            const [minMaxDates, count] = await Promise.all([
                this.salesRepository.createQueryBuilder('sale')
                    .select('MIN(sale.createdAt)', 'minDate')
                    .addSelect('MAX(sale.createdAt)', 'maxDate')
                    .getRawOne(),
                this.salesRepository.count()
            ]);
            console.log('Estatísticas do banco de dados:', {
                totalVendas: count,
                dataMaisAntiga: minMaxDates === null || minMaxDates === void 0 ? void 0 : minMaxDates.minDate,
                dataMaisRecente: minMaxDates === null || minMaxDates === void 0 ? void 0 : minMaxDates.maxDate
            });
            if (!minMaxDates || !minMaxDates.minDate) {
                console.log('Nenhuma data de venda encontrada no banco de dados');
                return [];
            }
            const sales = await this.salesRepository.find({
                where: {
                    createdAt: (0, typeorm_2.Between)(startDate, endDate)
                },
                order: { createdAt: 'DESC' },
                relations: ['items', 'customer', 'channel'],
                take: 100
            });
            console.log(`Encontradas ${sales.length} vendas no período`);
            if (sales.length > 0) {
                console.log('Primeira venda:', sales[0].createdAt);
                console.log('Última venda:', sales[sales.length - 1].createdAt);
            }
            return sales;
        }
        catch (error) {
            console.error('Erro detalhado em getSalesByPeriod:', {
                error: error.message,
                stack: error.stack,
                startDate,
                endDate
            });
            throw new Error(`Falha ao buscar vendas por período: ${error.message}`);
        }
    }
    async getSalesSummaryByStatus() {
        try {
            console.log('Iniciando getSalesSummaryByStatus');
            const result = await this.salesRepository
                .createQueryBuilder('sale')
                .select('sale.sale_status_desc', 'status')
                .addSelect('COUNT(*)', 'count')
                .addSelect('SUM(sale.total_amount::float)', 'total')
                .groupBy('sale.sale_status_desc')
                .getRawMany();
            console.log('Resultado da consulta por status:', JSON.stringify(result, null, 2));
            return result;
        }
        catch (error) {
            console.error('Erro detalhado em getSalesSummaryByStatus:', error);
            if (error instanceof Error) {
                console.error('Stack trace:', error.stack);
            }
            throw new Error(`Falha ao buscar resumo de vendas por status: ${error.message}`);
        }
    }
    async getSalesByChannel() {
        try {
            console.log('Iniciando getSalesByChannel');
            const result = await this.salesRepository
                .createQueryBuilder('sale')
                .select('sale.channel_id', 'channelId')
                .addSelect('COUNT(*)', 'count')
                .addSelect('SUM(sale.total_amount::float)', 'total')
                .groupBy('sale.channel_id')
                .getRawMany();
            console.log('Resultado da consulta por canal:', JSON.stringify(result, null, 2));
            return result;
        }
        catch (error) {
            console.error('Erro detalhado em getSalesByChannel:', error);
            if (error instanceof Error) {
                console.error('Stack trace:', error.stack);
            }
            throw new Error(`Falha ao buscar vendas por canal: ${error.message}`);
        }
    }
    async comparePeriods(params) {
        const { current, previous } = params;
        const [currentSummary, previousSummary, currentTrend] = await Promise.all([
            this.summaryBetween(current.startDate, current.endDate),
            this.summaryBetween(previous.startDate, previous.endDate),
            this.trendBetween(current.startDate, current.endDate),
        ]);
        const deltaCount = currentSummary.count - previousSummary.count;
        const deltaTotal = currentSummary.total - previousSummary.total;
        const pct = (a, b) => (b === 0 ? (a === 0 ? 0 : 100) : (a / b - 1) * 100);
        return {
            current: currentSummary,
            previous: previousSummary,
            deltas: {
                count: { abs: deltaCount, pct: pct(currentSummary.count, previousSummary.count) },
                total: { abs: deltaTotal, pct: pct(currentSummary.total, previousSummary.total) },
            },
            trend: currentTrend,
        };
    }
    async summaryBetween(startDate, endDate) {
        const res = await this.salesRepository
            .createQueryBuilder('sale')
            .select('COUNT(sale.id)', 'count')
            .addSelect('COALESCE(SUM(sale.total_amount), 0)', 'total')
            .where('sale.created_at BETWEEN :start AND :end', { start: startDate.toISOString(), end: endDate.toISOString() })
            .getRawOne();
        return { count: parseInt((res === null || res === void 0 ? void 0 : res.count) || '0', 10), total: parseFloat((res === null || res === void 0 ? void 0 : res.total) || '0') };
    }
    async trendBetween(startDate, endDate) {
        const rows = await this.salesRepository
            .createQueryBuilder('sale')
            .select('DATE(sale.created_at)', 'date')
            .addSelect('COUNT(sale.id)', 'count')
            .addSelect('COALESCE(SUM(sale.total_amount), 0)', 'total')
            .where('sale.created_at BETWEEN :start AND :end', { start: startDate.toISOString(), end: endDate.toISOString() })
            .groupBy('DATE(sale.created_at)')
            .orderBy('date', 'ASC')
            .getRawMany();
        return rows.map(r => ({ date: r.date, count: parseInt(r.count, 10) || 0, total: parseFloat(r.total || '0') }));
    }
};
exports.SalesReportService = SalesReportService;
exports.SalesReportService = SalesReportService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(sale_entity_1.Sale)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SalesReportService);
//# sourceMappingURL=sales-report.service.js.map