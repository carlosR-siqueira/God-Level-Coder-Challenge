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
exports.Customer = void 0;
const typeorm_1 = require("typeorm");
let Customer = class Customer {
};
exports.Customer = Customer;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Customer.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'customer_name', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", Object)
], Customer.prototype, "customerName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", Object)
], Customer.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'phone_number', type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", Object)
], Customer.prototype, "phoneNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", Object)
], Customer.prototype, "cpf", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'birth_date', type: 'date', nullable: true }),
    __metadata("design:type", Object)
], Customer.prototype, "birthDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 10, nullable: true }),
    __metadata("design:type", Object)
], Customer.prototype, "gender", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'store_id', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], Customer.prototype, "storeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'sub_brand_id', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], Customer.prototype, "subBrandId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'registration_origin', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", Object)
], Customer.prototype, "registrationOrigin", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'agree_terms', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Customer.prototype, "agreeTerms", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'receive_promotions_email', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Customer.prototype, "receivePromotionsEmail", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'receive_promotions_sms', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Customer.prototype, "receivePromotionsSms", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], Customer.prototype, "createdAt", void 0);
exports.Customer = Customer = __decorate([
    (0, typeorm_1.Entity)('customers')
], Customer);
//# sourceMappingURL=customer.entity.js.map