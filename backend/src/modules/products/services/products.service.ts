import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, Between, MoreThanOrEqual, LessThanOrEqual } from 'typeorm';
import { Product } from '@modules/products/entities/product.entity';
import { Category } from '@modules/products/entities/category.entity';
import { CreateProductDto } from '@modules/products/dto/create-product.dto';
import { UpdateProductDto } from '@modules/products/dto/update-product.dto';
import { ProductFilterDto } from '@modules/products/dto/product-filter.dto';
import { PaginationResponseDto, PaginationMetaDto } from '@common/dto/pagination-response.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async findAll(
    filter: Partial<ProductFilterDto> = {},
    page = 1,
    limit = 10
  ): Promise<PaginationResponseDto<Product>> {
    const skip = (page - 1) * limit;
    
    const where: any = {};
    
    // Apply filters
    if (filter.name) {
      where.name = Like(`%${filter.name}%`);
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
    
    // Execute query with pagination
    const [items, total] = await this.productRepository.findAndCount({
      where,
      relations: ['category'],
      order: { id: 'ASC' },
      skip,
      take: limit,
    });
    
    // Calculate pagination metadata
    const totalPages = Math.ceil(total / limit);
    
    const meta: PaginationMetaDto = {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    };
    
    return new PaginationResponseDto(items, meta);
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: ['category'],
    });

    if (!product) {
      throw new NotFoundException(`Product with ID "${id}" not found`);
    }

    return product;
  }

  async findByCategory(
    categoryId: number,
    page = 1,
    limit = 10
  ): Promise<PaginationResponseDto<Product>> {
    const skip = (page - 1) * limit;
    
    // Verificar se a categoria existe
    const category = await this.categoryRepository.findOne({
      where: { id: categoryId }
    });
    
    if (!category) {
      throw new NotFoundException(`Category with ID "${categoryId}" not found`);
    }
    
    const [items, total] = await this.productRepository.findAndCount({
      where: { categoryId },
      relations: ['category'],
      order: { id: 'ASC' },
      skip,
      take: limit,
    });
    
    const totalPages = Math.ceil(total / limit);
    
    const meta: PaginationMetaDto = {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    };
    
    return new PaginationResponseDto(items, meta);
  }

  async create(createProductDto: CreateProductDto): Promise<Product> {
    // Verificar se a categoria existe
    const category = await this.categoryRepository.findOne({
      where: { id: createProductDto.categoryId }
    });
    
    if (!category) {
      throw new NotFoundException(
        `Category with ID "${createProductDto.categoryId}" not found`
      );
    }
    
    const product = this.productRepository.create({
      ...createProductDto,
      category,
    });
    
    return this.productRepository.save(product);
  }

  async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.findOne(id);
    
    // Se estiver atualizando a categoria, verificar se a nova categoria existe
    if (updateProductDto.categoryId) {
      const category = await this.categoryRepository.findOne({
        where: { id: updateProductDto.categoryId }
      });
      
      if (!category) {
        throw new NotFoundException(
          `Category with ID "${updateProductDto.categoryId}" not found`
        );
      }
      
      product.category = category;
    }
    
    // Atualizar os outros campos
    Object.assign(product, updateProductDto);
    
    return this.productRepository.save(product);
  }

  async remove(id: number): Promise<void> {
    const result = await this.productRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Product with ID "${id}" not found`);
    }
  }

  async findAllCategories(): Promise<Category[]> {
    return this.categoryRepository.find();
  }

  async findCategoryById(id: number): Promise<Category> {
    const category = await this.categoryRepository.findOneBy({ id });
    if (!category) {
      throw new NotFoundException(`Category with ID "${id}" not found`);
    }
    return category;
  }

  async createCategory(categoryData: Partial<Category>): Promise<Category> {
    const category = this.categoryRepository.create(categoryData);
    return this.categoryRepository.save(category);
  }

  async updateCategory(
    id: number,
    categoryData: Partial<Category>,
  ): Promise<Category> {
    const category = await this.findCategoryById(id);
    return this.categoryRepository.save({
      ...category,
      ...categoryData,
    });
  }

  async removeCategory(id: number): Promise<void> {
    const result = await this.categoryRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Category with ID "${id}" not found`);
    }
  }
}
