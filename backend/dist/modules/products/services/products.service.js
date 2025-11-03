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
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_entity_1 = require("../entities/product.entity");
const category_entity_1 = require("../entities/category.entity");
const pagination_response_dto_1 = require("../../../common/dto/pagination-response.dto");
let ProductsService = class ProductsService {
    constructor(productRepository, categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }
    async findAll(filter = {}, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const where = {};
        if (filter.name) {
            where.name = (0, typeorm_2.Like)(`%${filter.name}%`);
        }
        if (filter.categoryId) {
            where.categoryId = filter.categoryId;
        }
        if (filter.brandId) {
            where.brandId = filter.brandId;
        }
        if (filter.barCode) {
            where.barCode = filter.barCode;
        }
        if (filter.internalCode) {
            where.internalCode = filter.internalCode;
        }
        if (typeof filter.isActive !== 'undefined') {
            where.isActive = filter.isActive;
        }
        const [items, total] = await this.productRepository.findAndCount({
            where,
            relations: ['category'],
            order: { id: 'ASC' },
            skip,
            take: limit,
        });
        const totalPages = Math.ceil(total / limit);
        const meta = {
            page,
            limit,
            total,
            totalPages,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1,
        };
        return new pagination_response_dto_1.PaginationResponseDto(items, meta);
    }
    async findOne(id) {
        const product = await this.productRepository.findOne({
            where: { id },
            relations: ['category'],
        });
        if (!product) {
            throw new common_1.NotFoundException(`Product with ID "${id}" not found`);
        }
        return product;
    }
    async findByCategory(categoryId, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const category = await this.categoryRepository.findOne({
            where: { id: categoryId }
        });
        if (!category) {
            throw new common_1.NotFoundException(`Category with ID "${categoryId}" not found`);
        }
        const [items, total] = await this.productRepository.findAndCount({
            where: { categoryId },
            relations: ['category'],
            order: { id: 'ASC' },
            skip,
            take: limit,
        });
        const totalPages = Math.ceil(total / limit);
        const meta = {
            page,
            limit,
            total,
            totalPages,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1,
        };
        return new pagination_response_dto_1.PaginationResponseDto(items, meta);
    }
    async create(createProductDto) {
        const category = await this.categoryRepository.findOne({
            where: { id: createProductDto.categoryId }
        });
        if (!category) {
            throw new common_1.NotFoundException(`Category with ID "${createProductDto.categoryId}" not found`);
        }
        const product = this.productRepository.create(Object.assign(Object.assign({}, createProductDto), { category }));
        return this.productRepository.save(product);
    }
    async update(id, updateProductDto) {
        const product = await this.findOne(id);
        if (updateProductDto.categoryId) {
            const category = await this.categoryRepository.findOne({
                where: { id: updateProductDto.categoryId }
            });
            if (!category) {
                throw new common_1.NotFoundException(`Category with ID "${updateProductDto.categoryId}" not found`);
            }
            product.category = category;
        }
        Object.assign(product, updateProductDto);
        return this.productRepository.save(product);
    }
    async remove(id) {
        const result = await this.productRepository.delete(id);
        if (result.affected === 0) {
            throw new common_1.NotFoundException(`Product with ID "${id}" not found`);
        }
    }
    async findAllCategories() {
        return this.categoryRepository.find();
    }
    async findCategoryById(id) {
        const category = await this.categoryRepository.findOneBy({ id });
        if (!category) {
            throw new common_1.NotFoundException(`Category with ID "${id}" not found`);
        }
        return category;
    }
    async createCategory(categoryData) {
        const category = this.categoryRepository.create(categoryData);
        return this.categoryRepository.save(category);
    }
    async updateCategory(id, categoryData) {
        const category = await this.findCategoryById(id);
        return this.categoryRepository.save(Object.assign(Object.assign({}, category), categoryData));
    }
    async removeCategory(id) {
        const result = await this.categoryRepository.delete(id);
        if (result.affected === 0) {
            throw new common_1.NotFoundException(`Category with ID "${id}" not found`);
        }
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __param(1, (0, typeorm_1.InjectRepository)(category_entity_1.Category)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ProductsService);
//# sourceMappingURL=products.service.js.map