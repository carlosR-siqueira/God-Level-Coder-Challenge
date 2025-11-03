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
exports.ProductAnalysisResponseDto = exports.ProductAnalysisItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class ProductAnalysisItemDto {
}
exports.ProductAnalysisItemDto = ProductAnalysisItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID do produto',
        example: 1
    }),
    __metadata("design:type", Number)
], ProductAnalysisItemDto.prototype, "productId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Nome do produto',
        example: 'X-Burger Especial'
    }),
    __metadata("design:type", String)
], ProductAnalysisItemDto.prototype, "productName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID da categoria',
        example: 1
    }),
    __metadata("design:type", Number)
], ProductAnalysisItemDto.prototype, "categoryId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Nome da categoria',
        example: 'Burgers'
    }),
    __metadata("design:type", String)
], ProductAnalysisItemDto.prototype, "categoryName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Quantidade total vendida',
        example: 150
    }),
    __metadata("design:type", Number)
], ProductAnalysisItemDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Receita total gerada',
        example: 3750.00
    }),
    __metadata("design:type", Number)
], ProductAnalysisItemDto.prototype, "revenue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Ticket médio do produto',
        example: 25.00
    }),
    __metadata("design:type", Number)
], ProductAnalysisItemDto.prototype, "averageTicket", void 0);
class ProductAnalysisResponseDto {
}
exports.ProductAnalysisResponseDto = ProductAnalysisResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Data/hora de início da análise',
        type: String,
        format: 'date-time'
    }),
    __metadata("design:type", Date)
], ProductAnalysisResponseDto.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Data/hora de fim da análise',
        type: String,
        format: 'date-time'
    }),
    __metadata("design:type", Date)
], ProductAnalysisResponseDto.prototype, "endDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Filtros aplicados na análise',
        type: Object,
        example: {
            channelIds: [1, 2],
            categoryIds: [3],
            dayOfWeek: 4,
            startHour: 18,
            endHour: 22
        }
    }),
    __metadata("design:type", Object)
], ProductAnalysisResponseDto.prototype, "filters", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Lista de produtos com suas métricas',
        type: [ProductAnalysisItemDto]
    }),
    __metadata("design:type", Array)
], ProductAnalysisResponseDto.prototype, "products", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Métricas gerais',
        type: Object,
        example: {
            totalProducts: 45,
            totalQuantity: 1200,
            totalRevenue: 30000.00,
            averageTicket: 25.00
        }
    }),
    __metadata("design:type", Object)
], ProductAnalysisResponseDto.prototype, "summary", void 0);
//# sourceMappingURL=product-analysis-response.dto.js.map