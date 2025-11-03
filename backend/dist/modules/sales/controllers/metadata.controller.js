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
exports.MetadataController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const channel_entity_1 = require("../entities/channel.entity");
const sale_entity_1 = require("../entities/sale.entity");
let MetadataController = class MetadataController {
    constructor(channelRepo, saleRepo) {
        this.channelRepo = channelRepo;
        this.saleRepo = saleRepo;
    }
    async channels() {
        const rows = await this.channelRepo.createQueryBuilder('c')
            .select('MIN(c.id)', 'id')
            .addSelect('c.name', 'name')
            .addSelect('c.type', 'type')
            .groupBy('c.name, c.type')
            .orderBy('c.name', 'ASC')
            .getRawMany();
        return rows.map(r => ({ id: Number(r.id), name: r.name, type: r.type }));
    }
    async statuses() {
        const rows = await this.saleRepo
            .createQueryBuilder('sale')
            .select('sale.sale_status_desc', 'status')
            .where('sale.sale_status_desc IS NOT NULL')
            .groupBy('sale.sale_status_desc')
            .orderBy('sale.sale_status_desc', 'ASC')
            .getRawMany();
        return rows.map(r => r.status);
    }
};
exports.MetadataController = MetadataController;
__decorate([
    (0, common_1.Get)('channels'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], MetadataController.prototype, "channels", null);
__decorate([
    (0, common_1.Get)('statuses'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], MetadataController.prototype, "statuses", null);
exports.MetadataController = MetadataController = __decorate([
    (0, swagger_1.ApiTags)('metadata'),
    (0, common_1.Controller)('metadata'),
    __param(0, (0, typeorm_1.InjectRepository)(channel_entity_1.Channel)),
    __param(1, (0, typeorm_1.InjectRepository)(sale_entity_1.Sale)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], MetadataController);
//# sourceMappingURL=metadata.controller.js.map