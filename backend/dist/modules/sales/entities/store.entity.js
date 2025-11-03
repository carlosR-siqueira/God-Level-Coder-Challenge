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
exports.Store = void 0;
const typeorm_1 = require("typeorm");
let Store = class Store {
};
exports.Store = Store;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Store.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'brand_id', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], Store.prototype, "brandId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'sub_brand_id', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], Store.prototype, "subBrandId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], Store.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", Object)
], Store.prototype, "city", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 2, nullable: true }),
    __metadata("design:type", Object)
], Store.prototype, "state", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", Object)
], Store.prototype, "district", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'address_street', type: 'varchar', length: 200, nullable: true }),
    __metadata("design:type", Object)
], Store.prototype, "addressStreet", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'address_number', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], Store.prototype, "addressNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 10, nullable: true }),
    __metadata("design:type", Object)
], Store.prototype, "zipcode", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 9, scale: 6, nullable: true }),
    __metadata("design:type", Object)
], Store.prototype, "latitude", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 9, scale: 6, nullable: true }),
    __metadata("design:type", Object)
], Store.prototype, "longitude", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_active', type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Store.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_own', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Store.prototype, "isOwn", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_holding', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Store.prototype, "isHolding", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'creation_date', type: 'date', nullable: true }),
    __metadata("design:type", Object)
], Store.prototype, "creationDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], Store.prototype, "createdAt", void 0);
exports.Store = Store = __decorate([
    (0, typeorm_1.Entity)('stores')
], Store);
//# sourceMappingURL=store.entity.js.map