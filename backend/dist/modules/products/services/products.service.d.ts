import { Repository } from 'typeorm';
import { Product } from '@modules/products/entities/product.entity';
import { Category } from '@modules/products/entities/category.entity';
import { CreateProductDto } from '@modules/products/dto/create-product.dto';
import { UpdateProductDto } from '@modules/products/dto/update-product.dto';
import { ProductFilterDto } from '@modules/products/dto/product-filter.dto';
import { PaginationResponseDto } from '@common/dto/pagination-response.dto';
export declare class ProductsService {
    private readonly productRepository;
    private readonly categoryRepository;
    constructor(productRepository: Repository<Product>, categoryRepository: Repository<Category>);
    findAll(filter?: Partial<ProductFilterDto>, page?: number, limit?: number): Promise<PaginationResponseDto<Product>>;
    findOne(id: number): Promise<Product>;
    findByCategory(categoryId: number, page?: number, limit?: number): Promise<PaginationResponseDto<Product>>;
    create(createProductDto: CreateProductDto): Promise<Product>;
    update(id: number, updateProductDto: UpdateProductDto): Promise<Product>;
    remove(id: number): Promise<void>;
    findAllCategories(): Promise<Category[]>;
    findCategoryById(id: number): Promise<Category>;
    createCategory(categoryData: Partial<Category>): Promise<Category>;
    updateCategory(id: number, categoryData: Partial<Category>): Promise<Category>;
    removeCategory(id: number): Promise<void>;
}
