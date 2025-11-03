"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SharedModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const product_entity_1 = require("../modules/products/entities/product.entity");
const category_entity_1 = require("../modules/products/entities/category.entity");
const sale_entity_1 = require("../modules/sales/entities/sale.entity");
const sale_item_entity_1 = require("../modules/sales/entities/sale-item.entity");
const channel_entity_1 = require("../modules/sales/entities/channel.entity");
let SharedModule = class SharedModule {
};
exports.SharedModule = SharedModule;
exports.SharedModule = SharedModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                product_entity_1.Product,
                category_entity_1.Category,
                sale_entity_1.Sale,
                sale_item_entity_1.SaleItem,
                channel_entity_1.Channel
            ]),
        ],
        exports: [
            typeorm_1.TypeOrmModule,
        ],
    })
], SharedModule);
//# sourceMappingURL=shared.module.js.map