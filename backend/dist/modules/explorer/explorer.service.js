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
exports.ExplorerService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const sale_entity_1 = require("../sales/entities/sale.entity");
let ExplorerService = class ExplorerService {
    constructor(saleRepo) {
        this.saleRepo = saleRepo;
    }
    async runQuery(body) {
        var _a, _b, _c, _d, _e, _f, _g;
        const groupBy = ((_a = body.groupBy) === null || _a === void 0 ? void 0 : _a.length) ? body.groupBy : [];
        const metrics = ((_b = body.metrics) === null || _b === void 0 ? void 0 : _b.length) ? body.metrics : ['count'];
        const limit = Math.min(Math.max(body.limit || 100, 1), 1000);
        const invalidGroup = groupBy.find(g => !['channel_id', 'sale_status_desc', 'date_day'].includes(g));
        if (invalidGroup)
            throw new common_1.BadRequestException(`Invalid groupBy: ${invalidGroup}`);
        const invalidMetric = metrics.find(m => !['count', 'sum_total_amount'].includes(m));
        if (invalidMetric)
            throw new common_1.BadRequestException(`Invalid metric: ${invalidMetric}`);
        const qb = this.saleRepo.createQueryBuilder('sale');
        if (((_c = body.dateRange) === null || _c === void 0 ? void 0 : _c.from) || ((_d = body.dateRange) === null || _d === void 0 ? void 0 : _d.to)) {
            const from = ((_e = body.dateRange) === null || _e === void 0 ? void 0 : _e.from) || '1970-01-01';
            const to = ((_f = body.dateRange) === null || _f === void 0 ? void 0 : _f.to) || '2999-12-31';
            qb.andWhere('DATE(sale.created_at) BETWEEN :from AND :to', { from, to });
        }
        const filterable = new Set(['channel_id', 'sale_status_desc', 'store_id', 'customer_id']);
        if (body.filters) {
            Object.entries(body.filters).forEach(([key, value]) => {
                if (!filterable.has(key))
                    return;
                if (Array.isArray(value)) {
                    qb.andWhere(`sale.${key} IN (:...${key})`, { [key]: value });
                }
                else {
                    qb.andWhere(`sale.${key} = :${key}`, { [key]: value });
                }
            });
        }
        const selects = [];
        const groups = [];
        groupBy.forEach(g => {
            if (g === 'date_day') {
                selects.push("DATE(sale.created_at) as date");
                groups.push('DATE(sale.created_at)');
            }
            else {
                selects.push(`sale.${g} as ${g}`);
                groups.push(`sale.${g}`);
            }
        });
        metrics.forEach(m => {
            if (m === 'count')
                selects.push('COUNT(sale.id) as count');
            if (m === 'sum_total_amount')
                selects.push('COALESCE(SUM(sale.total_amount), 0) as total');
        });
        if (!selects.length)
            selects.push('COUNT(sale.id) as count');
        qb.select(selects);
        if (groups.length)
            qb.groupBy(groups.join(', '));
        (_g = body.orderBy) === null || _g === void 0 ? void 0 : _g.forEach(o => {
            const dir = o.direction || 'DESC';
            const allowedOrder = new Set(['count', 'total', 'channel_id', 'sale_status_desc', 'date']);
            if (!allowedOrder.has(o.field))
                return;
            qb.addOrderBy(o.field.includes('_') ? `sale.${o.field}` : o.field, dir);
        });
        qb.limit(limit);
        const rows = await qb.getRawMany();
        return { rows };
    }
};
exports.ExplorerService = ExplorerService;
exports.ExplorerService = ExplorerService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(sale_entity_1.Sale)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ExplorerService);
//# sourceMappingURL=explorer.service.js.map