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
exports.SalesController = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const swagger_1 = require("@nestjs/swagger");
const sales_service_1 = require("../services/sales.service");
const sale_entity_1 = require("../entities/sale.entity");
const product_analysis_dto_1 = require("../dto/product-analysis.dto");
const product_analysis_response_dto_1 = require("../dto/product-analysis-response.dto");
let SalesController = class SalesController {
    constructor(salesService) {
        this.salesService = salesService;
    }
    async findAll() {
        try {
            return await this.salesService.findAll();
        }
        catch (error) {
            throw new common_1.HttpException('Erro ao buscar vendas', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async findByDateRange(startDateStr, endDateStr) {
        console.log('Recebida requisição para /sales/date-range', { startDateStr, endDateStr });
        try {
            console.log('Convertendo datas...');
            const startDate = new Date(startDateStr);
            const endDate = new Date(endDateStr);
            console.log('Datas convertidas:', { startDate, endDate });
            if (!startDateStr || !endDateStr) {
                const error = new Error('As datas de início e fim são obrigatórias');
                console.error('Erro de validação de data:', error);
                throw error;
            }
            if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
                const error = new Error('Formato de data inválido. Use YYYY-MM-DD');
                console.error('Erro de validação de data:', error);
                throw error;
            }
            if (startDate > endDate) {
                const error = new Error('A data inicial não pode ser maior que a data final');
                console.error('Erro de validação de data:', error);
                throw error;
            }
            endDate.setHours(23, 59, 59, 999);
            console.log('Datas finais ajustadas:', { startDate, endDate });
            console.log('Chamando salesService.findByDateRange...');
            const result = await this.salesService.findByDateRange(startDate, endDate);
            console.log('Resultado recebido do serviço, quantidade de itens:', (result === null || result === void 0 ? void 0 : result.length) || 0);
            return result;
        }
        catch (error) {
            console.error('Erro no controlador findByDateRange:', error);
            throw error;
        }
    }
    async findByStore(storeId) {
        const parsedId = +storeId;
        if (isNaN(parsedId)) {
            throw new common_1.HttpException('ID da loja inválido', common_1.HttpStatus.BAD_REQUEST);
        }
        const sales = await this.salesService.findByStore(parsedId);
        if (!sales || sales.length === 0) {
            throw new common_1.HttpException('Nenhuma venda encontrada para esta loja', common_1.HttpStatus.NOT_FOUND);
        }
        return sales;
    }
    async findByChannel(channelId) {
        const parsedId = +channelId;
        if (isNaN(parsedId)) {
            throw new common_1.HttpException('ID do canal inválido', common_1.HttpStatus.BAD_REQUEST);
        }
        const sales = await this.salesService.findByChannel(parsedId);
        if (!sales || sales.length === 0) {
            throw new common_1.HttpException('Nenhuma venda encontrada para este canal', common_1.HttpStatus.NOT_FOUND);
        }
        return sales;
    }
    async findOne(id) {
        const parsedId = +id;
        if (isNaN(parsedId)) {
            throw new common_1.HttpException('ID inválido', common_1.HttpStatus.BAD_REQUEST);
        }
        const sale = await this.salesService.findOne(parsedId);
        if (!sale) {
            throw new common_1.HttpException('Venda não encontrada', common_1.HttpStatus.NOT_FOUND);
        }
        return sale;
    }
    async findByStatus(status) {
        const sales = await this.salesService.findByStatus(status);
        if (!sales || sales.length === 0) {
            throw new common_1.HttpException(`Nenhuma venda encontrada com o status '${status}'`, common_1.HttpStatus.NOT_FOUND);
        }
        return sales;
    }
    async findByStatusPaginated(status, page = 1, limit = 10) {
        if (isNaN(page) || page < 1) {
            throw new common_1.HttpException('Número da página inválido', common_1.HttpStatus.BAD_REQUEST);
        }
        if (isNaN(limit) || limit < 1 || limit > 100) {
            throw new common_1.HttpException('Limite por página deve estar entre 1 e 100', common_1.HttpStatus.BAD_REQUEST);
        }
        const [data, total] = await this.salesService.findByStatusPaginated(status, page, limit);
        if (!data || data.length === 0) {
            throw new common_1.HttpException(`Nenhuma venda encontrada com o status '${status}'`, common_1.HttpStatus.NOT_FOUND);
        }
        return {
            data,
            total,
            page,
            totalPages: Math.ceil(total / limit)
        };
    }
    async analyzeProducts(filters) {
        try {
            return await this.salesService.analyzeProducts(filters);
        }
        catch (error) {
            console.error('Erro ao analisar produtos:', error);
            throw new common_1.HttpException('Erro ao processar a análise de produtos', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
};
exports.SalesController = SalesController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todas as vendas', description: 'Retorna uma lista com todas as vendas cadastradas no sistema.' }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Lista de vendas retornada com sucesso',
        type: [sale_entity_1.Sale]
    }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
        description: 'Ocorreu um erro ao buscar as vendas'
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SalesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('date-range'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar vendas por intervalo de dados' }),
    (0, swagger_1.ApiQuery)({ name: 'startDate', required: true, type: String, example: '2023-01-01', description: 'Data inicial (YYYY-MM-DD)' }),
    (0, swagger_1.ApiQuery)({ name: 'endDate', required: true, type: String, example: '2023-12-31', description: 'Data final (YYYY-MM-DD)' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de vendas no período' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Parâmetros inválidos' }),
    (0, swagger_1.ApiResponse)({ status: 500, description: 'Erro ao processar a requisição' }),
    __param(0, (0, common_1.Query)('startDate')),
    __param(1, (0, common_1.Query)('endDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], SalesController.prototype, "findByDateRange", null);
__decorate([
    (0, common_1.Get)('store/:storeId'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar vendas por loja', description: 'Retorna todas as vendas associadas a uma loja específica.' }),
    (0, swagger_1.ApiParam)({ name: 'storeId', description: 'ID da loja', type: Number }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Vendas da loja retornadas com sucesso',
        type: [sale_entity_1.Sale]
    }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.BAD_REQUEST,
        description: 'ID da loja inválido'
    }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.NOT_FOUND,
        description: 'Nenhuma venda encontrada para esta loja'
    }),
    __param(0, (0, common_1.Param)('storeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SalesController.prototype, "findByStore", null);
__decorate([
    (0, common_1.Get)('channel/:channelId'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar vendas por canal', description: 'Retorna todas as vendas associadas a um canal de venda específico.' }),
    (0, swagger_1.ApiParam)({ name: 'channelId', description: 'ID do canal de venda', type: Number }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Vendas do canal retornadas com sucesso',
        type: [sale_entity_1.Sale]
    }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.BAD_REQUEST,
        description: 'ID do canal inválido'
    }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.NOT_FOUND,
        description: 'Nenhuma venda encontrada para este canal'
    }),
    __param(0, (0, common_1.Param)('channelId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SalesController.prototype, "findByChannel", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar venda por ID', description: 'Retorna os detalhes de uma venda específica.' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID da venda', type: Number }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Venda encontrada com sucesso',
        type: sale_entity_1.Sale
    }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.BAD_REQUEST,
        description: 'ID inválido'
    }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.NOT_FOUND,
        description: 'Venda não encontrada'
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SalesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)('status/:status'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar vendas por status', description: 'Retorna todas as vendas com um status específico.' }),
    (0, swagger_1.ApiParam)({
        name: 'status',
        description: 'Status da venda',
        enum: ['pendente', 'pago', 'cancelado', 'entregue', 'em_andamento'],
        example: 'pago'
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Vendas encontradas com sucesso',
        type: [sale_entity_1.Sale]
    }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.NOT_FOUND,
        description: 'Nenhuma venda encontrada com este status'
    }),
    __param(0, (0, common_1.Param)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SalesController.prototype, "findByStatus", null);
__decorate([
    (0, common_1.Get)('status/:status/paginated'),
    (0, swagger_1.ApiOperation)({
        summary: 'Listar vendas por status com paginação',
        description: 'Retorna as vendas de um status específico com suporte a paginação.'
    }),
    (0, swagger_1.ApiParam)({
        name: 'status',
        description: 'Status da venda',
        enum: ['pendente', 'pago', 'cancelado', 'entregue', 'em_andamento'],
        example: 'pago'
    }),
    (0, swagger_1.ApiQuery)({
        name: 'page',
        required: false,
        type: Number,
        description: 'Número da página (padrão: 1)',
        example: 1
    }),
    (0, swagger_1.ApiQuery)({
        name: 'limit',
        required: false,
        type: Number,
        description: 'Quantidade de itens por página (padrão: 10, máximo: 100)',
        example: 10
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Vendas encontradas com sucesso',
        schema: {
            type: 'object',
            properties: {
                data: { type: 'array', items: { $ref: '#/components/schemas/Sale' } },
                total: { type: 'number', example: 1 },
                page: { type: 'number', example: 1 },
                limit: { type: 'number', example: 10 },
                totalPages: { type: 'number', example: 1 }
            }
        }
    }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.BAD_REQUEST,
        description: 'Parâmetros de paginação inválidos'
    }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.NOT_FOUND,
        description: 'Nenhuma venda encontrada com este status'
    }),
    __param(0, (0, common_1.Param)('status')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, Number]),
    __metadata("design:returntype", Promise)
], SalesController.prototype, "findByStatusPaginated", null);
__decorate([
    (0, common_1.Post)('products/analysis'),
    (0, swagger_1.ApiOperation)({
        summary: 'Analisar produtos mais vendidos',
        description: 'Retorna uma análise dos produtos mais vendidos com base nos filtros fornecidos.'
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Análise de produtos retornada com sucesso',
        type: product_analysis_response_dto_1.ProductAnalysisResponseDto
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Parâmetros inválidos'
    }),
    (0, swagger_1.ApiResponse)({
        status: 500,
        description: 'Erro ao processar a análise'
    }),
    __param(0, (0, common_1.Body)(new common_1.ValidationPipe({ transform: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [product_analysis_dto_1.ProductAnalysisDto]),
    __metadata("design:returntype", Promise)
], SalesController.prototype, "analyzeProducts", null);
exports.SalesController = SalesController = __decorate([
    (0, swagger_1.ApiTags)('sales'),
    (0, common_1.Controller)('sales'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [sales_service_1.SalesService])
], SalesController);
//# sourceMappingURL=sales.controller.js.map