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
exports.SampleDataController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const sample_data_service_1 = require("../services/sample-data.service");
const jwt_auth_guard_1 = require("../../../auth/guards/jwt-auth.guard");
let SampleDataController = class SampleDataController {
    constructor(sampleDataService) {
        this.sampleDataService = sampleDataService;
    }
    async create() {
        return this.sampleDataService.createSampleData();
    }
};
exports.SampleDataController = SampleDataController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Cria dados de exemplo para teste' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Dados de exemplo criados com sucesso',
        schema: {
            type: 'object',
            properties: {
                message: { type: 'string', example: 'Dados de exemplo criados com sucesso' },
                count: { type: 'number', example: 50 }
            }
        }
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Já existem dados no banco' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SampleDataController.prototype, "create", null);
exports.SampleDataController = SampleDataController = __decorate([
    (0, swagger_1.ApiTags)('sample-data'),
    (0, common_1.Controller)('sample-data'),
    __metadata("design:paramtypes", [sample_data_service_1.SampleDataService])
], SampleDataController);
//# sourceMappingURL=sample-data.controller.js.map