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
exports.SampleDataService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const sale_entity_1 = require("../../sales/entities/sale.entity");
let SampleDataService = class SampleDataService {
    constructor(salesRepository) {
        this.salesRepository = salesRepository;
    }
    async createSampleData() {
        try {
            const count = await this.salesRepository.count();
            if (count > 0) {
                console.log('Já existem dados no banco. Nenhum dado de exemplo foi criado.');
                return { message: 'Já existem dados no banco', count };
            }
            console.log('Criando dados de exemplo...');
            const channels = [1, 2, 3];
            const statuses = ['Pendente', 'Pago', 'Enviado', 'Entregue', 'Cancelado'];
            const stores = [1, 2, 3];
            const sales = [];
            const now = new Date();
            for (let i = 0; i < 50; i++) {
                const daysAgo = Math.floor(Math.random() * 30);
                const saleDate = new Date(now);
                saleDate.setDate(now.getDate() - daysAgo);
                const channelId = channels[Math.floor(Math.random() * channels.length)];
                const status = statuses[Math.floor(Math.random() * statuses.length)];
                const totalAmount = Math.floor(Math.random() * 1000) + 50;
                const sale = new sale_entity_1.Sale();
                sale.storeId = stores[Math.floor(Math.random() * stores.length)];
                sale.customerId = 1000 + i;
                sale.customerName = `Cliente ${i + 1}`;
                sale.channelId = channelId;
                sale.codSale1 = `V${1000 + i}`;
                sale.codSale2 = `PED-${1000 + i}`;
                sale.saleStatusDesc = status;
                sale.totalAmountItems = totalAmount;
                sale.totalDiscount = Math.floor(Math.random() * 20);
                sale.totalIncrease = 0;
                sale.deliveryFee = Math.random() > 0.7 ? 10 : 0;
                sale.serviceTaxFee = Math.random() > 0.5 ? totalAmount * 0.1 : 0;
                sale.totalAmount = totalAmount +
                    (sale.deliveryFee || 0) +
                    (sale.serviceTaxFee || 0) -
                    (sale.totalDiscount || 0);
                const observation = {
                    paymentMethod: ['Cartão', 'Dinheiro', 'PIX'][Math.floor(Math.random() * 3)],
                    paymentStatus: ['Pendente', 'Pago', 'Estornado', 'Cancelado'][Math.floor(Math.random() * 4)],
                    notes: Math.random() > 0.8 ? 'Pedido especial' : null
                };
                sale.observation = JSON.stringify(observation);
                const saleDateCopy = new Date(saleDate);
                const timezoneOffset = saleDateCopy.getTimezoneOffset() * 60000;
                const localISOTime = new Date(saleDateCopy.getTime() - timezoneOffset).toISOString().slice(0, 19).replace('T', ' ');
                sale.createdAt = new Date(localISOTime);
                sales.push(sale);
            }
            await this.salesRepository.save(sales);
            console.log(`Dados de exemplo criados com sucesso! ${sales.length} vendas adicionadas.`);
            return {
                message: 'Dados de exemplo criados com sucesso',
                count: sales.length
            };
        }
        catch (error) {
            console.error('Erro ao criar dados de exemplo:', error);
            throw new Error('Falha ao criar dados de exemplo');
        }
    }
};
exports.SampleDataService = SampleDataService;
exports.SampleDataService = SampleDataService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(sale_entity_1.Sale)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SampleDataService);
//# sourceMappingURL=sample-data.service.js.map