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
exports.DashboardFilterDto = exports.PaymentMethod = exports.OrderStatus = exports.GroupBy = exports.TimeRange = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
var TimeRange;
(function (TimeRange) {
    TimeRange["TODAY"] = "today";
    TimeRange["YESTERDAY"] = "yesterday";
    TimeRange["LAST_7_DAYS"] = "last7days";
    TimeRange["LAST_30_DAYS"] = "last30days";
    TimeRange["THIS_MONTH"] = "thisMonth";
    TimeRange["LAST_MONTH"] = "lastMonth";
    TimeRange["CUSTOM"] = "custom";
})(TimeRange || (exports.TimeRange = TimeRange = {}));
var GroupBy;
(function (GroupBy) {
    GroupBy["HOUR"] = "hour";
    GroupBy["DAY"] = "day";
    GroupBy["WEEK"] = "week";
    GroupBy["MONTH"] = "month";
})(GroupBy || (exports.GroupBy = GroupBy = {}));
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["PENDING"] = "pending";
    OrderStatus["CONFIRMED"] = "confirmed";
    OrderStatus["PREPARING"] = "preparing";
    OrderStatus["READY"] = "ready";
    OrderStatus["DELIVERED"] = "delivered";
    OrderStatus["CANCELLED"] = "cancelled";
    OrderStatus["REFUNDED"] = "refunded";
})(OrderStatus || (exports.OrderStatus = OrderStatus = {}));
var PaymentMethod;
(function (PaymentMethod) {
    PaymentMethod["CASH"] = "cash";
    PaymentMethod["CREDIT_CARD"] = "credit_card";
    PaymentMethod["DEBIT_CARD"] = "debit_card";
    PaymentMethod["PIX"] = "pix";
    PaymentMethod["MEAL_VOUCHER"] = "meal_voucher";
    PaymentMethod["BANK_TRANSFER"] = "bank_transfer";
    PaymentMethod["OTHER"] = "other";
})(PaymentMethod || (exports.PaymentMethod = PaymentMethod = {}));
class DashboardFilterDto {
    constructor() {
        this.timeRange = TimeRange.TODAY;
        this.groupBy = GroupBy.DAY;
        this.page = 1;
        this.limit = 10;
    }
}
exports.DashboardFilterDto = DashboardFilterDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Período de tempo',
        enum: TimeRange,
        default: TimeRange.TODAY
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(TimeRange),
    __metadata("design:type", String)
], DashboardFilterDto.prototype, "timeRange", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Data inicial (apenas quando timeRange = custom)',
        example: '2023-01-01'
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], DashboardFilterDto.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Data final (apenas quando timeRange = custom)',
        example: '2023-12-31'
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], DashboardFilterDto.prototype, "endDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Agrupar por',
        enum: GroupBy,
        default: GroupBy.DAY
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(GroupBy),
    __metadata("design:type", String)
], DashboardFilterDto.prototype, "groupBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ID do restaurante',
        example: 1
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value, 10)),
    __metadata("design:type", Number)
], DashboardFilterDto.prototype, "restaurantId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ID da categoria',
        example: 1
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value, 10)),
    __metadata("design:type", Number)
], DashboardFilterDto.prototype, "categoryId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ID do canal de venda (iFood, Rappi, etc.)',
        example: 1
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value, 10)),
    __metadata("design:type", Number)
], DashboardFilterDto.prototype, "salesChannelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Status do pedido',
        enum: OrderStatus,
        isArray: true
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => (Array.isArray(value) ? value : [value])),
    (0, class_validator_1.IsEnum)(OrderStatus, { each: true }),
    __metadata("design:type", Array)
], DashboardFilterDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ID do produto',
        example: 1
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value, 10)),
    __metadata("design:type", Number)
], DashboardFilterDto.prototype, "productId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Método de pagamento',
        enum: PaymentMethod,
        isArray: true
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => (Array.isArray(value) ? value : [value])),
    (0, class_validator_1.IsEnum)(PaymentMethod, { each: true }),
    __metadata("design:type", Array)
], DashboardFilterDto.prototype, "paymentMethod", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Valor mínimo do pedido',
        example: 50.00,
        type: Number
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], DashboardFilterDto.prototype, "minAmount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Valor máximo do pedido',
        example: 200.00,
        type: Number
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], DashboardFilterDto.prototype, "maxAmount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Termo de busca (nome do cliente, telefone, etc.)',
        example: 'João Silva'
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DashboardFilterDto.prototype, "searchTerm", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Número da página para paginação',
        example: 1,
        default: 1
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], DashboardFilterDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Quantidade de itens por página',
        example: 10,
        default: 10
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], DashboardFilterDto.prototype, "limit", void 0);
//# sourceMappingURL=dashboard-filter.dto.js.map