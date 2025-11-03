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
exports.Sale = void 0;
const typeorm_1 = require("typeorm");
const channel_entity_1 = require("./channel.entity");
const customer_entity_1 = require("../../customers/entities/customer.entity");
const store_entity_1 = require("./store.entity");
const sale_item_entity_1 = require("./sale-item.entity");
let Sale = class Sale {
};
exports.Sale = Sale;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Sale.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'store_id' }),
    __metadata("design:type", Number)
], Sale.prototype, "storeId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => store_entity_1.Store),
    (0, typeorm_1.JoinColumn)({ name: 'store_id' }),
    __metadata("design:type", store_entity_1.Store)
], Sale.prototype, "store", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'sub_brand_id', nullable: true }),
    __metadata("design:type", Number)
], Sale.prototype, "subBrandId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'customer_id', nullable: true }),
    __metadata("design:type", Number)
], Sale.prototype, "customerId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => customer_entity_1.Customer),
    (0, typeorm_1.JoinColumn)({ name: 'customer_id' }),
    __metadata("design:type", customer_entity_1.Customer)
], Sale.prototype, "customer", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'channel_id' }),
    __metadata("design:type", Number)
], Sale.prototype, "channelId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => channel_entity_1.Channel),
    (0, typeorm_1.JoinColumn)({ name: 'channel_id' }),
    __metadata("design:type", channel_entity_1.Channel)
], Sale.prototype, "channel", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'cod_sale1', nullable: true }),
    __metadata("design:type", String)
], Sale.prototype, "codSale1", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'cod_sale2', nullable: true }),
    __metadata("design:type", String)
], Sale.prototype, "codSale2", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Sale.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'customer_name', nullable: true }),
    __metadata("design:type", String)
], Sale.prototype, "customerName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'sale_status_desc', nullable: true }),
    __metadata("design:type", String)
], Sale.prototype, "saleStatusDesc", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'total_amount_items', type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], Sale.prototype, "totalAmountItems", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'total_discount', type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], Sale.prototype, "totalDiscount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'total_increase', type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], Sale.prototype, "totalIncrease", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'delivery_fee', type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], Sale.prototype, "deliveryFee", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'service_tax_fee', type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], Sale.prototype, "serviceTaxFee", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'total_amount', type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], Sale.prototype, "totalAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'value_paid', type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], Sale.prototype, "valuePaid", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'production_seconds', nullable: true }),
    __metadata("design:type", Number)
], Sale.prototype, "productionSeconds", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'delivery_seconds', nullable: true }),
    __metadata("design:type", Number)
], Sale.prototype, "deliverySeconds", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'people_quantity', nullable: true }),
    __metadata("design:type", Number)
], Sale.prototype, "peopleQuantity", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'discount_reason', nullable: true }),
    __metadata("design:type", String)
], Sale.prototype, "discountReason", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'increase_reason', nullable: true }),
    __metadata("design:type", String)
], Sale.prototype, "increaseReason", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Sale.prototype, "origin", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => sale_item_entity_1.SaleItem, item => item.sale, { cascade: true }),
    __metadata("design:type", Array)
], Sale.prototype, "items", void 0);
exports.Sale = Sale = __decorate([
    (0, typeorm_1.Entity)('sales')
], Sale);
//# sourceMappingURL=sale.entity.js.map