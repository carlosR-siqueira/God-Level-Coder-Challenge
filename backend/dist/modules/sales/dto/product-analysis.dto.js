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
exports.ProductAnalysisDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class ProductAnalysisDto {
}
exports.ProductAnalysisDto = ProductAnalysisDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Data inicial para a análise (YYYY-MM-DD)',
        example: '2023-01-01',
        required: true
    }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], ProductAnalysisDto.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Data final para a análise (YYYY-MM-DD)',
        example: '2023-12-31',
        required: true
    }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], ProductAnalysisDto.prototype, "endDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'IDs dos canais para filtrar (opcional)',
        example: [1, 2, 3],
        required: false,
        type: [Number]
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsNumber)({}, { each: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], ProductAnalysisDto.prototype, "channelIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'IDs das categorias para filtrar (opcional)',
        example: [1, 2],
        required: false,
        type: [Number]
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsNumber)({}, { each: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], ProductAnalysisDto.prototype, "categoryIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Dia da semana para filtrar (0-6, onde 0 é Domingo)',
        example: 4,
        required: false,
        minimum: 0,
        maximum: 6
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)([0, 1, 2, 3, 4, 5, 6]),
    __metadata("design:type", Number)
], ProductAnalysisDto.prototype, "dayOfWeek", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Hora inicial para filtrar (0-23)',
        example: 18,
        required: false,
        minimum: 0,
        maximum: 23
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(Array.from({ length: 24 }, (_, i) => i)),
    __metadata("design:type", Number)
], ProductAnalysisDto.prototype, "startHour", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Hora final para filtrar (0-23)',
        example: 22,
        required: false,
        minimum: 0,
        maximum: 23
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(Array.from({ length: 24 }, (_, i) => i)),
    __metadata("design:type", Number)
], ProductAnalysisDto.prototype, "endHour", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Ordenação dos resultados',
        example: 'quantity',
        enum: ['quantity', 'revenue'],
        required: false,
        default: 'quantity'
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['quantity', 'revenue']),
    __metadata("design:type", String)
], ProductAnalysisDto.prototype, "orderBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Ordem de classificação',
        example: 'DESC',
        enum: ['ASC', 'DESC'],
        required: false,
        default: 'DESC'
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    __metadata("design:type", String)
], ProductAnalysisDto.prototype, "orderDirection", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Número máximo de resultados a serem retornados',
        example: 10,
        required: false,
        default: 10
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], ProductAnalysisDto.prototype, "limit", void 0);
//# sourceMappingURL=product-analysis.dto.js.map