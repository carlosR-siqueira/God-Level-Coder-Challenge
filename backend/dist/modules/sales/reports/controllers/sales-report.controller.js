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
exports.SalesReportController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const sales_report_service_1 = require("../services/sales-report.service");
const passport_1 = require("@nestjs/passport");
let SalesReportController = class SalesReportController {
    constructor(salesReportService) {
        this.salesReportService = salesReportService;
    }
    async getSalesByPeriod(startDate, endDate) {
        try {
            if (startDate > endDate) {
                throw new common_1.HttpException('A data inicial não pode ser maior que a data final', common_1.HttpStatus.BAD_REQUEST);
            }
            const endOfDay = new Date(endDate);
            endOfDay.setDate(endOfDay.getDate() + 1);
            return await this.salesReportService.getSalesByPeriod(startDate, endOfDay);
        }
        catch (error) {
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException('Erro ao buscar vendas por período', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async comparePeriods(startDate, endDate) {
        if (startDate > endDate) {
            throw new common_1.HttpException('A data inicial não pode ser maior que a data final', common_1.HttpStatus.BAD_REQUEST);
        }
        const durationMs = endDate.getTime() - startDate.getTime();
        const prevEnd = new Date(startDate.getTime() - 1);
        const prevStart = new Date(prevEnd.getTime() - durationMs);
        return this.salesReportService.comparePeriods({ current: { startDate, endDate }, previous: { startDate: prevStart, endDate: prevEnd } });
    }
    async getSalesSummaryByStatus() {
        try {
            return await this.salesReportService.getSalesSummaryByStatus();
        }
        catch (error) {
            throw new common_1.HttpException('Erro ao buscar resumo de vendas por status', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async getSalesByChannel() {
        try {
            return await this.salesReportService.getSalesByChannel();
        }
        catch (error) {
            throw new common_1.HttpException('Erro ao buscar vendas por canal', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
};
exports.SalesReportController = SalesReportController;
__decorate([
    (0, common_1.Get)('by-period'),
    (0, swagger_1.ApiOperation)({ summary: 'Obter vendas por período' }),
    (0, swagger_1.ApiQuery)({ name: 'startDate', required: true, type: Date, description: 'Data inicial (YYYY-MM-DD)' }),
    (0, swagger_1.ApiQuery)({ name: 'endDate', required: true, type: Date, description: 'Data final (YYYY-MM-DD)' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de vendas no período especificado' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Parâmetros inválidos' }),
    (0, swagger_1.ApiResponse)({ status: 500, description: 'Erro ao processar a requisição' }),
    __param(0, (0, common_1.Query)('startDate', new common_1.ParseDatePipe())),
    __param(1, (0, common_1.Query)('endDate', new common_1.ParseDatePipe())),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Date,
        Date]),
    __metadata("design:returntype", Promise)
], SalesReportController.prototype, "getSalesByPeriod", null);
__decorate([
    (0, common_1.Get)('compare'),
    (0, swagger_1.ApiOperation)({ summary: 'Comparar períodos (atual vs anterior equivalente)' }),
    (0, swagger_1.ApiQuery)({ name: 'startDate', required: true, type: Date, description: 'Data inicial (YYYY-MM-DD)' }),
    (0, swagger_1.ApiQuery)({ name: 'endDate', required: true, type: Date, description: 'Data final (YYYY-MM-DD)' }),
    __param(0, (0, common_1.Query)('startDate', new common_1.ParseDatePipe())),
    __param(1, (0, common_1.Query)('endDate', new common_1.ParseDatePipe())),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Date,
        Date]),
    __metadata("design:returntype", Promise)
], SalesReportController.prototype, "comparePeriods", null);
__decorate([
    (0, common_1.Get)('summary-by-status'),
    (0, swagger_1.ApiOperation)({ summary: 'Obter resumo de vendas por status' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Resumo de vendas agrupado por status' }),
    (0, swagger_1.ApiResponse)({ status: 500, description: 'Erro ao processar a requisição' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SalesReportController.prototype, "getSalesSummaryByStatus", null);
__decorate([
    (0, common_1.Get)('by-channel'),
    (0, swagger_1.ApiOperation)({ summary: 'Obter vendas por canal' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Vendas agrupadas por canal' }),
    (0, swagger_1.ApiResponse)({ status: 500, description: 'Erro ao processar a requisição' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SalesReportController.prototype, "getSalesByChannel", null);
exports.SalesReportController = SalesReportController = __decorate([
    (0, swagger_1.ApiTags)('reports'),
    (0, common_1.Controller)('reports/sales'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __metadata("design:paramtypes", [sales_report_service_1.SalesReportService])
], SalesReportController);
//# sourceMappingURL=sales-report.controller.js.map