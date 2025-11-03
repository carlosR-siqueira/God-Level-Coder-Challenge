import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Param, 
  UseGuards, 
  HttpStatus, 
  HttpException,
  ParseIntPipe,
  NotFoundException,
  Delete,
  Put,
  Query,
  UsePipes,
  ValidationPipe,
  DefaultValuePipe
} from '@nestjs/common';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiBearerAuth, 
  ApiParam,
  ApiOkResponse,
  ApiQuery,
  ApiExtraModels,
  getSchemaPath
} from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { ProductsService } from '../services/products.service';
import { Product } from '../entities/product.entity';
import { CreateProductDto } from '../dto/create-product.dto';
import { UpdateProductDto } from '../dto/update-product.dto';
import { ProductFilterDto } from '../dto/product-filter.dto';
import { PaginationResponseDto } from '@common/dto/pagination-response.dto';

@ApiTags('products')
@Controller('products')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
@ApiExtraModels(PaginationResponseDto)
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ApiOperation({ 
    summary: 'Listar produtos',
    description: 'Retorna uma lista paginada de produtos com base nos filtros fornecidos.'
  })
  @ApiQuery({ 
    name: 'name', 
    required: false, 
    description: 'Filtrar por nome (busca parcial)' 
  })
  @ApiQuery({ 
    name: 'categoryId', 
    required: false, 
    description: 'Filtrar por ID da categoria' 
  })
  @ApiQuery({ 
    name: 'brandId', 
    required: false, 
    description: 'Filtrar por ID da marca' 
  })
  @ApiQuery({ 
    name: 'isActive', 
    required: false, 
    description: 'Filtrar por status ativo/inativo',
    type: Boolean
  })
  @ApiQuery({ 
    name: 'page', 
    required: false, 
    description: 'Número da página',
    type: Number
  })
  @ApiQuery({ 
    name: 'limit', 
    required: false, 
    description: 'Itens por página',
    type: Number
  })
  @ApiOkResponse({
    description: 'Lista de produtos retornada com sucesso',
    schema: {
      allOf: [
        { $ref: getSchemaPath(PaginationResponseDto) },
        {
          properties: {
            data: {
              type: 'array',
              items: { $ref: getSchemaPath(Product) }
            }
          }
        }
      ]
    }
  })
  @UsePipes(new ValidationPipe({ transform: true }))
  async findAll(
    @Query() filter: ProductFilterDto
  ): Promise<PaginationResponseDto<Product>> {
    try {
      const { page = 1, limit = 10, ...rest } = filter;
      return await this.productsService.findAll(rest, page, limit);
    } catch (error) {
      throw new HttpException(
        'Erro ao buscar produtos',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Obter detalhes de um produto',
    description: 'Retorna os detalhes de um produto específico pelo seu ID.'
  })
  @ApiParam({
    name: 'id',
    required: true,
    type: Number,
    description: 'ID do produto',
    example: 1
  })
  @ApiOkResponse({
    description: 'Detalhes do produto',
    type: Product
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Produto não encontrado'
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number
  ): Promise<Product> {
    try {
      return await this.productsService.findOne(id);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new HttpException(
          `Produto com ID ${id} não encontrado`,
          HttpStatus.NOT_FOUND
        );
      }
      throw new HttpException(
        'Erro ao buscar produto',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Post()
  @ApiOperation({ 
    summary: 'Criar um novo produto',
    description: 'Cria um novo produto no sistema.'
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Produto criado com sucesso',
    type: Product
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Dados inválidos fornecidos'
  })
  @UsePipes(new ValidationPipe({ transform: true }))
  async create(@Body() createProductDto: CreateProductDto): Promise<Product> {
    try {
      return await this.productsService.create(createProductDto);
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Erro ao criar o produto',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Put(':id')
  @ApiOperation({ 
    summary: 'Atualizar um produto',
    description: 'Atualiza os dados de um produto existente.'
  })
  @ApiParam({
    name: 'id',
    description: 'ID do produto a ser atualizado',
    type: 'integer',
    example: 1
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Produto atualizado com sucesso',
    type: Product
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Produto não encontrado'
  })
  @UsePipes(new ValidationPipe({ transform: true }))
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProductDto: UpdateProductDto
  ): Promise<Product> {
    try {
      return await this.productsService.update(id, updateProductDto);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new HttpException(
          error.message,
          HttpStatus.NOT_FOUND
        );
      }
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Erro ao atualizar o produto',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Delete(':id')
  @ApiOperation({ 
    summary: 'Remover um produto',
    description: 'Remove um produto do sistema.'
  })
  @ApiParam({
    name: 'id',
    description: 'ID do produto a ser removido',
    type: 'integer',
    example: 1
  })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Produto removido com sucesso'
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Produto não encontrado'
  })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    try {
      await this.productsService.remove(id);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new HttpException(
          error.message,
          HttpStatus.NOT_FOUND
        );
      }
      throw new HttpException(
        'Erro ao remover o produto',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get('category/:categoryId')
  @ApiOperation({
    summary: 'Listar produtos por categoria',
    description: 'Retorna uma lista paginada de produtos de uma categoria específica.'
  })
  @ApiParam({
    name: 'categoryId',
    description: 'ID da categoria',
    type: 'integer',
    example: 1
  })
  @ApiQuery({ 
    name: 'page', 
    required: false, 
    description: 'Número da página',
    type: Number
  })
  @ApiQuery({ 
    name: 'limit', 
    required: false, 
    description: 'Itens por página',
    type: Number
  })
  @ApiOkResponse({
    description: 'Lista de produtos da categoria',
    schema: {
      allOf: [
        { $ref: getSchemaPath(PaginationResponseDto) },
        {
          properties: {
            data: {
              type: 'array',
              items: { $ref: getSchemaPath(Product) }
            }
          }
        }
      ]
    }
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Categoria não encontrada'
  })
  async findByCategory(
    @Param('categoryId', ParseIntPipe) categoryId: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page = 1,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit = 10
  ): Promise<PaginationResponseDto<Product>> {
    try {
      return await this.productsService.findByCategory(categoryId, page, limit);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new HttpException(
          `Categoria com ID ${categoryId} não encontrada`,
          HttpStatus.NOT_FOUND
        );
      }
      throw new HttpException(
        'Erro ao buscar produtos por categoria',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

}
