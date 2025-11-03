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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardStatsDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class DashboardStatsDto {
}
exports.DashboardStatsDto = DashboardStatsDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total de vendas' }),
    __metadata("design:type", Number)
], DashboardStatsDto.prototype, "totalSales", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total de receita' }),
    __metadata("design:type", Number)
], DashboardStatsDto.prototype, "totalRevenue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Ticket médio' }),
    __metadata("design:type", Number)
], DashboardStatsDto.prototype, "averageTicket", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total de clientes' }),
    __metadata("design:type", Number)
], DashboardStatsDto.prototype, "totalCustomers", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Taxa de conversão' }),
    __metadata("design:type", Number)
], DashboardStatsDto.prototype, "conversionRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendas por canal', type: Object }),
    __metadata("design:type", Object)
], DashboardStatsDto.prototype, "salesByChannel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendas por status', type: Object }),
    __metadata("design:type", Object)
], DashboardStatsDto.prototype, "salesByStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendas recentes', type: Array }),
    __metadata("design:type", Array)
], DashboardStatsDto.prototype, "recentSales", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendas por período', type: Array }),
    __metadata("design:type", Array)
], DashboardStatsDto.prototype, "salesTrend", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendas por dia', type: Array }),
    __metadata("design:type", Array)
], DashboardStatsDto.prototype, "salesByDay", void 0);
//# sourceMappingURL=dashboard-stats.dto.js.map