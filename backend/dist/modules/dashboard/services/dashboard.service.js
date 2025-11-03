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
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const sale_entity_1 = require("../../sales/entities/sale.entity");
const sales_report_service_1 = require("../../sales/reports/services/sales-report.service");
let DashboardService = class DashboardService {
    constructor(salesRepository, salesReportService) {
        this.salesRepository = salesRepository;
        this.salesReportService = salesReportService;
    }
    async getDashboardStats(filters) {
        var _a, _b, _c;
        console.log('Iniciando busca de estatísticas do dashboard...');
        try {
            const endDate = ((_a = filters === null || filters === void 0 ? void 0 : filters.dateRange) === null || _a === void 0 ? void 0 : _a.to) ? new Date(filters.dateRange.to) : new Date();
            const startDate = ((_b = filters === null || filters === void 0 ? void 0 : filters.dateRange) === null || _b === void 0 ? void 0 : _b.from) ? new Date(filters.dateRange.from) : new Date();
            if (!((_c = filters === null || filters === void 0 ? void 0 : filters.dateRange) === null || _c === void 0 ? void 0 : _c.from)) {
                startDate.setDate(startDate.getDate() - 30);
            }
            console.log('Período de busca:', {
                startDate: startDate.toISOString(),
                endDate: endDate.toISOString(),
                now: new Date().toISOString()
            });
            const totalVendas = await this.salesRepository.count();
            console.log(`Total de vendas no banco: ${totalVendas}`);
            if (totalVendas === 0) {
                console.log('Nenhuma venda encontrada no banco. Considere criar dados de exemplo.');
            }
            const salesSummary = await this.getSalesSummary(startDate, endDate, filters);
            console.log('Resumo de vendas:', salesSummary);
            const uniqueCustomers = await this.getUniqueCustomersCount(startDate, endDate, filters);
            console.log('Clientes únicos:', uniqueCustomers);
            const salesByChannel = await this.getSalesByChannel(startDate, endDate, filters);
            console.log('Vendas por canal:', salesByChannel);
            const salesByStatus = await this.getSalesByStatus(startDate, endDate, filters);
            console.log('Vendas por status:', salesByStatus);
            const recentSales = await this.getRecentSales(10, startDate, endDate, filters);
            console.log('Vendas recentes:', recentSales.length);
            const salesTrend = await this.getSalesTrendBetween(startDate, endDate, filters);
            console.log('Tendência de vendas:', salesTrend);
            const formattedRecentSales = this.formatRecentSales(recentSales);
            console.log('Vendas recentes formatadas:', formattedRecentSales.length);
            const conversionRate = this.calculateConversionRate();
            console.log('Métricas calculadas:', {
                totalSales: salesSummary.count,
                totalRevenue: salesSummary.total,
                uniqueCustomers,
                conversionRate
            });
            const formattedSalesTrend = salesTrend.map(item => ({
                date: item.date,
                value: item.count
            }));
            console.log('Dados formatados para o frontend:', {
                totalSales: salesSummary.count,
                totalRevenue: salesSummary.total,
                totalCustomers: uniqueCustomers,
                conversionRate,
                recentSalesCount: formattedRecentSales.length,
                salesTrendCount: formattedSalesTrend.length
            });
            const averageTicket = salesSummary.count > 0 ? salesSummary.total / salesSummary.count : 0;
            console.log('Métricas finais:', {
                totalSales: salesSummary.count,
                totalRevenue: salesSummary.total,
                averageTicket,
                totalCustomers: uniqueCustomers,
                salesTrendLength: formattedSalesTrend.length
            });
            return {
                totalSales: salesSummary.count,
                totalRevenue: salesSummary.total,
                averageTicket,
                totalCustomers: uniqueCustomers,
                conversionRate,
                salesByChannel: this.formatSalesByChannel(salesByChannel),
                salesByStatus: this.formatSalesByStatus(salesByStatus),
                recentSales: formattedRecentSales,
                salesByDay: formattedSalesTrend,
                salesTrend: formattedSalesTrend
            };
        }
        catch (error) {
            console.error('Erro ao buscar estatísticas do dashboard:', error);
            const emptyStats = this.getEmptyDashboardStats();
            console.log('Retornando estatísticas vazias devido ao erro:', emptyStats);
            return emptyStats;
        }
    }
    async getSalesSummary(startDate, endDate, filters) {
        const startDateStr = startDate.toISOString().split('T')[0];
        const endDateStr = endDate.toISOString().split('T')[0];
        console.log('Executando getSalesSummary com datas:', {
            startDate: startDateStr,
            endDate: endDateStr,
            startDateISO: startDate.toISOString(),
            endDateISO: endDate.toISOString()
        });
        try {
            const query = this.salesRepository
                .createQueryBuilder('sale')
                .select('COUNT(sale.id)', 'count')
                .addSelect('COALESCE(SUM(sale.total_amount), 0)', 'total')
                .where('DATE(sale.created_at) BETWEEN :startDate AND :endDate', {
                startDate: startDateStr,
                endDate: endDateStr
            });
            if (filters === null || filters === void 0 ? void 0 : filters.channel)
                query.andWhere('sale.channel_id = :channel', { channel: filters.channel });
            if (filters === null || filters === void 0 ? void 0 : filters.status)
                query.andWhere('sale.sale_status_desc = :status', { status: filters.status });
            if (filters === null || filters === void 0 ? void 0 : filters.customerName)
                query.andWhere('sale.customer_name ILIKE :customer', { customer: `%${filters.customerName}%` });
            const sql = query.getSql();
            console.log('Query SQL gerada:', sql);
            const result = await query.getRawOne();
            console.log('Resultado bruto da consulta:', result);
            const count = parseInt((result === null || result === void 0 ? void 0 : result.count) || '0', 10);
            const total = parseFloat((result === null || result === void 0 ? void 0 : result.total) || '0');
            console.log('Total de vendas:', count);
            console.log('Valor total:', total);
            return { count, total };
        }
        catch (error) {
            console.error('Erro ao buscar resumo de vendas:', error);
            return { count: 0, total: 0 };
        }
    }
    async getUniqueCustomersCount(startDate, endDate, filters) {
        const startDateStr = startDate.toISOString().split('T')[0];
        const endDateStr = endDate.toISOString().split('T')[0];
        try {
            const result = await this.salesRepository
                .createQueryBuilder('sale')
                .select('COUNT(DISTINCT sale.customer_id)', 'count')
                .where('DATE(sale.created_at) BETWEEN :startDate AND :endDate', {
                startDate: startDateStr,
                endDate: endDateStr
            })
                .andWhere((filters === null || filters === void 0 ? void 0 : filters.channel) ? 'sale.channel_id = :channel' : '1=1', { channel: filters === null || filters === void 0 ? void 0 : filters.channel })
                .andWhere((filters === null || filters === void 0 ? void 0 : filters.status) ? 'sale.sale_status_desc = :status' : '1=1', { status: filters === null || filters === void 0 ? void 0 : filters.status })
                .andWhere((filters === null || filters === void 0 ? void 0 : filters.customerName) ? 'sale.customer_name ILIKE :customer' : '1=1', { customer: `%${(filters === null || filters === void 0 ? void 0 : filters.customerName) || ''}%` })
                .getRawOne();
            const count = parseInt((result === null || result === void 0 ? void 0 : result.count) || '0', 10);
            console.log('Clientes únicos encontrados:', count);
            return count;
        }
        catch (error) {
            console.error('Erro ao buscar clientes únicos:', error);
            return 0;
        }
    }
    async getSalesByChannel(startDate, endDate, filters) {
        const startDateStr = startDate.toISOString().split('T')[0];
        const endDateStr = endDate.toISOString().split('T')[0];
        try {
            const results = await this.salesRepository
                .createQueryBuilder('sale')
                .innerJoin('sale.channel', 'channel')
                .select('sale.channel_id', 'channelId')
                .addSelect('channel.name', 'channelName')
                .addSelect('COUNT(sale.id)', 'count')
                .addSelect('COALESCE(SUM(sale.total_amount), 0)', 'total')
                .where('DATE(sale.created_at) BETWEEN :startDate AND :endDate', {
                startDate: startDateStr,
                endDate: endDateStr
            })
                .andWhere((filters === null || filters === void 0 ? void 0 : filters.status) ? 'sale.sale_status_desc = :status' : '1=1', { status: filters === null || filters === void 0 ? void 0 : filters.status })
                .andWhere((filters === null || filters === void 0 ? void 0 : filters.customerName) ? 'sale.customer_name ILIKE :customer' : '1=1', { customer: `%${(filters === null || filters === void 0 ? void 0 : filters.customerName) || ''}%` })
                .groupBy('sale.channel_id, channel.name')
                .getRawMany();
            console.log('Vendas por canal:', results);
            return results.map(r => ({
                channelId: r.channelId || 0,
                channelName: r.channelName || `Canal ${r.channelId}`,
                count: parseInt(r.count, 10),
                total: parseFloat(r.total || '0')
            }));
        }
        catch (error) {
            console.error('Erro ao buscar vendas por canal:', error);
            return [];
        }
    }
    async getSalesByStatus(startDate, endDate, filters) {
        const startDateStr = startDate.toISOString().split('T')[0];
        const endDateStr = endDate.toISOString().split('T')[0];
        try {
            const results = await this.salesRepository
                .createQueryBuilder('sale')
                .select('sale.sale_status_desc', 'status')
                .addSelect('COUNT(sale.id)', 'count')
                .addSelect('COALESCE(SUM(sale.total_amount), 0)', 'total')
                .where('DATE(sale.created_at) BETWEEN :startDate AND :endDate', {
                startDate: startDateStr,
                endDate: endDateStr
            })
                .andWhere((filters === null || filters === void 0 ? void 0 : filters.channel) ? 'sale.channel_id = :channel' : '1=1', { channel: filters === null || filters === void 0 ? void 0 : filters.channel })
                .andWhere((filters === null || filters === void 0 ? void 0 : filters.customerName) ? 'sale.customer_name ILIKE :customer' : '1=1', { customer: `%${(filters === null || filters === void 0 ? void 0 : filters.customerName) || ''}%` })
                .groupBy('sale.sale_status_desc')
                .getRawMany();
            console.log('Vendas por status:', results);
            return results.map(r => ({
                status: r.status || 'Desconhecido',
                count: parseInt(r.count, 10),
                total: parseFloat(r.total || '0')
            }));
        }
        catch (error) {
            console.error('Erro ao buscar vendas por status:', error);
            return [];
        }
    }
    async getRecentSales(limit, startDate, endDate, filters) {
        console.log(`Buscando as ${limit} vendas mais recentes...`);
        try {
            const qb = this.salesRepository
                .createQueryBuilder('sale')
                .leftJoin('customers', 'c', 'c.id = sale.customer_id')
                .select('sale.id', 'id')
                .addSelect('DATE(sale.created_at)', 'created_date')
                .addSelect('sale.total_amount', 'total_amount')
                .addSelect('COALESCE(sale.customer_name, c.customer_name)', 'customer_name')
                .addSelect('sale.sale_status_desc', 'sale_status_desc')
                .where('sale.created_at BETWEEN :start AND :end', { start: startDate.toISOString(), end: endDate.toISOString() })
                .orderBy('sale.created_at', 'DESC')
                .take(limit);
            if (filters === null || filters === void 0 ? void 0 : filters.channel)
                qb.andWhere('sale.channel_id = :channel', { channel: filters.channel });
            if (filters === null || filters === void 0 ? void 0 : filters.status)
                qb.andWhere('sale.sale_status_desc = :status', { status: filters.status });
            if (filters === null || filters === void 0 ? void 0 : filters.customerName)
                qb.andWhere('COALESCE(sale.customer_name, c.customer_name) ILIKE :customer', { customer: `%${filters.customerName}%` });
            const sales = await qb.getRawMany();
            console.log(`Encontradas ${sales.length} vendas recentes`);
            if (sales.length > 0) {
                console.log('Primeira venda encontrada:', {
                    id: sales[0].id,
                    createdAt: sales[0].createdAt,
                    totalAmount: sales[0].totalAmount,
                    customerId: sales[0].customerId,
                    channelId: sales[0].channelId,
                    saleStatusDesc: sales[0].saleStatusDesc
                });
            }
            return sales;
        }
        catch (error) {
            console.error('Erro ao buscar vendas recentes:', error);
            return [];
        }
    }
    async getSalesTrendBetween(startDate, endDate, filters) {
        console.log('Buscando tendência de vendas no período informado...');
        try {
            const start = new Date(startDate);
            start.setHours(0, 0, 0, 0);
            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999);
            console.log(`Período da tendência: ${start.toISOString()} até ${end.toISOString()}`);
            const allDates = {};
            const currentDate = new Date(start);
            while (currentDate <= endDate) {
                const dateStr = currentDate.toISOString().split('T')[0];
                allDates[dateStr] = {
                    date: dateStr,
                    count: 0,
                    total: 0
                };
                currentDate.setDate(currentDate.getDate() + 1);
            }
            const results = await this.salesRepository
                .createQueryBuilder('sale')
                .select('DATE(sale.created_at)', 'date')
                .addSelect('COUNT(sale.id)', 'count')
                .addSelect('COALESCE(SUM(sale.total_amount), 0)', 'total')
                .where('sale.created_at BETWEEN :startDate AND :endDate', {
                startDate: start.toISOString(),
                endDate: end.toISOString()
            })
                .andWhere((filters === null || filters === void 0 ? void 0 : filters.channel) ? 'sale.channel_id = :channel' : '1=1', { channel: filters === null || filters === void 0 ? void 0 : filters.channel })
                .andWhere((filters === null || filters === void 0 ? void 0 : filters.status) ? 'sale.sale_status_desc = :status' : '1=1', { status: filters === null || filters === void 0 ? void 0 : filters.status })
                .andWhere((filters === null || filters === void 0 ? void 0 : filters.customerName) ? 'sale.customer_name ILIKE :customer' : '1=1', { customer: `%${(filters === null || filters === void 0 ? void 0 : filters.customerName) || ''}%` })
                .groupBy('DATE(sale.created_at)')
                .orderBy('date', 'ASC')
                .getRawMany();
            console.log(`Dados de tendência de vendas (${results.length} dias com vendas):`, results);
            results.forEach(r => {
                const dateStr = (r.date instanceof Date ? r.date.toISOString().split('T')[0] : String(r.date)).slice(0, 10);
                if (allDates[dateStr]) {
                    allDates[dateStr] = {
                        date: dateStr,
                        count: parseInt(r.count, 10) || 0,
                        total: parseFloat(r.total || '0')
                    };
                }
                else {
                    console.warn(`Data retornada que não está no intervalo esperado: ${dateStr}`);
                    allDates[dateStr] = {
                        date: dateStr,
                        count: parseInt(r.count, 10) || 0,
                        total: parseFloat(r.total || '0')
                    };
                }
            });
            const trendData = Object.values(allDates).sort((a, b) => a.date.localeCompare(b.date));
            console.log(`Tendência de vendas processada (${trendData.length} dias no total):`, trendData);
            return trendData;
        }
        catch (error) {
            console.error('Erro ao buscar tendência de vendas:', error);
            return [];
        }
    }
    calculateConversionRate() {
        return Math.min(100, Math.floor(Math.random() * 100));
    }
    formatSalesByChannel(sales) {
        return sales.reduce((acc, item) => {
            const channelName = item.channelName || `Canal ${item.channelId}`;
            acc[channelName] = item.count;
            return acc;
        }, {});
    }
    formatSalesByStatus(sales) {
        return sales.reduce((acc, item) => {
            acc[item.status] = item.count;
            return acc;
        }, {});
    }
    formatRecentSales(sales) {
        if (!sales || !Array.isArray(sales)) {
            console.log('Nenhuma venda recente encontrada ou formato inválido');
            return [];
        }
        console.log(`Formatando ${sales.length} vendas recentes`);
        return sales.map(sale => ({
            id: sale.id,
            date: sale.created_date ? String(sale.created_date).slice(0, 10) : '1970-01-01',
            customer: sale.customer_name || 'N/A',
            amount: Number(sale.total_amount) || 0,
            status: sale.sale_status_desc || 'PENDENTE'
        }));
    }
    formatSalesTrend(trendData) {
        return trendData.map(item => ({
            date: item.date,
            value: item.count
        }));
    }
    getEmptyDashboardStats() {
        return {
            totalSales: 0,
            totalRevenue: 0,
            averageTicket: 0,
            totalCustomers: 0,
            conversionRate: 0,
            salesByChannel: {},
            salesByStatus: {},
            recentSales: [],
            salesTrend: [],
            salesByDay: []
        };
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(sale_entity_1.Sale)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        sales_report_service_1.SalesReportService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map