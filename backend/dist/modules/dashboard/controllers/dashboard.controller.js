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
exports.DashboardController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const dashboard_service_1 = require("../services/dashboard.service");
const dashboard_filter_dto_1 = require("../dto/dashboard-filter.dto");
const dashboard_stats_dto_1 = require("../dto/dashboard-stats.dto");
const dashboard_responses_dto_1 = require("../dto/dashboard-responses.dto");
let DashboardController = class DashboardController {
    constructor(dashboardService) {
        this.dashboardService = dashboardService;
    }
    async getDashboard(query) {
        var _a;
        console.log('Received dashboard request with query:', query);
        try {
            const filters = {
                dateRange: query.startDate || query.endDate ? {
                    from: query.startDate,
                    to: query.endDate,
                } : undefined,
                channel: query.salesChannelId,
                status: ((_a = query.status) === null || _a === void 0 ? void 0 : _a.length) ? query.status[0] : undefined,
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
        }
        catch (error) {
            console.error('Error in dashboard controller:', error);
            if (error.status)
                throw error;
            throw new Error('Erro ao buscar estatísticas do dashboard');
        }
    }
    async getSalesSummary(filter) {
        try {
            const filters = {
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
        }
        catch (error) {
            if (error.status)
                throw error;
            throw new Error('Erro ao buscar resumo das vendas');
        }
    }
    async getTopProducts(filter) {
        try {
            const filters = {
                dateRange: filter.startDate || filter.endDate ? {
                    from: filter.startDate,
                    to: filter.endDate,
                } : undefined
            };
            if (filter.categoryId) {
                filters.filter = { categoryId: filter.categoryId };
            }
            return await this.dashboardService.getDashboardStats(filters);
        }
        catch (error) {
            if (error.status)
                throw error;
            throw new Error('Erro ao buscar produtos mais vendidos');
        }
    }
    async getSalesTrends(filter) {
        try {
            const filters = {
                dateRange: filter.startDate || filter.endDate ? {
                    from: filter.startDate,
                    to: filter.endDate,
                } : undefined
            };
            if (filter.groupBy) {
                filters.filter = { groupBy: filter.groupBy };
            }
            return await this.dashboardService.getDashboardStats(filters);
        }
        catch (error) {
            if (error.status)
                throw error;
            throw new Error('Erro ao buscar tendências de vendas');
        }
    }
    async getCustomerMetrics(filter) {
        try {
            return await this.dashboardService.getDashboardStats({
                dateRange: filter.startDate || filter.endDate ? {
                    from: filter.startDate,
                    to: filter.endDate,
                } : undefined,
            });
        }
        catch (error) {
            if (error.status)
                throw error;
            throw new Error('Erro ao buscar métricas de clientes');
        }
    }
};
exports.DashboardController = DashboardController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Obter estatísticas completas do dashboard' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Estatísticas do dashboard', type: dashboard_stats_dto_1.DashboardStatsDto }),
    __param(0, (0, common_1.Query)(new common_1.ValidationPipe({ transform: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dashboard_filter_dto_1.DashboardFilterDto]),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getDashboard", null);
__decorate([
    (0, common_1.Get)('summary'),
    (0, swagger_1.ApiOperation)({ summary: 'Obter resumo das vendas' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Resumo das vendas', type: dashboard_responses_dto_1.SalesSummaryResponseDto }),
    __param(0, (0, common_1.Query)(new common_1.ValidationPipe({ transform: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dashboard_filter_dto_1.DashboardFilterDto]),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getSalesSummary", null);
__decorate([
    (0, common_1.Get)('top-products'),
    (0, swagger_1.ApiOperation)({ summary: 'Obter produtos mais vendidos' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de produtos mais vendidos', type: [dashboard_responses_dto_1.TopProductResponseDto] }),
    __param(0, (0, common_1.Query)(new common_1.ValidationPipe({ transform: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dashboard_filter_dto_1.DashboardFilterDto]),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getTopProducts", null);
__decorate([
    (0, common_1.Get)('sales-trends'),
    (0, swagger_1.ApiOperation)({ summary: 'Obter tendências de vendas' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Dados de tendências de vendas', type: dashboard_responses_dto_1.SalesTrendsResponseDto }),
    __param(0, (0, common_1.Query)(new common_1.ValidationPipe({ transform: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dashboard_filter_dto_1.DashboardFilterDto]),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getSalesTrends", null);
__decorate([
    (0, common_1.Get)('customer-metrics'),
    (0, swagger_1.ApiOperation)({ summary: 'Obter métricas de clientes' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Métricas de clientes', type: dashboard_responses_dto_1.CustomerMetricsResponseDto }),
    __param(0, (0, common_1.Query)(new common_1.ValidationPipe({ transform: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dashboard_filter_dto_1.DashboardFilterDto]),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getCustomerMetrics", null);
exports.DashboardController = DashboardController = __decorate([
    (0, swagger_1.ApiTags)('Dashboard'),
    (0, common_1.Controller)('dashboard'),
    __metadata("design:paramtypes", [dashboard_service_1.DashboardService])
], DashboardController);
//# sourceMappingURL=dashboard.controller.js.map