import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sale } from '../../sales/entities/sale.entity';

@Injectable()
export class SampleDataService {
  constructor(
    @InjectRepository(Sale)
    private salesRepository: Repository<Sale>,
  ) {}

  async createSampleData() {
    try {
      // Verificar se já existem dados
      const count = await this.salesRepository.count();
      if (count > 0) {
        console.log('Já existem dados no banco. Nenhum dado de exemplo foi criado.');
        return { message: 'Já existem dados no banco', count };
      }

      console.log('Criando dados de exemplo...');
      
      // Criar canais de venda
      const channels = [1, 2, 3]; // IDs dos canais
      const statuses = ['Pendente', 'Pago', 'Enviado', 'Entregue', 'Cancelado'];
      const stores = [1, 2, 3]; // IDs das lojas

      // Criar vendas de exemplo (últimos 30 dias)
      const sales: Sale[] = [];
      const now = new Date();
      
      for (let i = 0; i < 50; i++) {
        const daysAgo = Math.floor(Math.random() * 30);
        const saleDate = new Date(now);
        saleDate.setDate(now.getDate() - daysAgo);
        
        const channelId = channels[Math.floor(Math.random() * channels.length)];
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        const totalAmount = Math.floor(Math.random() * 1000) + 50;
        
        const sale = new Sale() as any;
        sale.storeId = stores[Math.floor(Math.random() * stores.length)];
        sale.customerId = 1000 + i; // ID do cliente
        sale.customerName = `Cliente ${i + 1}`;
        sale.channelId = channelId;
        sale.codSale1 = `V${1000 + i}`;
        sale.codSale2 = `PED-${1000 + i}`;
        sale.saleStatusDesc = status;
        sale.totalAmountItems = totalAmount;
        sale.totalDiscount = Math.floor(Math.random() * 20);
        sale.totalIncrease = 0;
        sale.deliveryFee = Math.random() > 0.7 ? 10 : 0; // 30% de chance de ter taxa de entrega
        sale.serviceTaxFee = Math.random() > 0.5 ? totalAmount * 0.1 : 0; // 50% de chance de ter taxa de serviço
        
        // Calcular valor total
        sale.totalAmount = totalAmount + 
          (sale.deliveryFee || 0) + 
          (sale.serviceTaxFee || 0) - 
          (sale.totalDiscount || 0);
        
        // Definir dados adicionais como JSON na colona observation
        const observation = {
          paymentMethod: ['Cartão', 'Dinheiro', 'PIX'][Math.floor(Math.random() * 3)],
          paymentStatus: ['Pendente', 'Pago', 'Estornado', 'Cancelado'][Math.floor(Math.random() * 4)],
          notes: Math.random() > 0.8 ? 'Pedido especial' : null
        };
        
        sale.observation = JSON.stringify(observation);
        
        // Definir datas - Garantir que a data seja salva corretamente
        // Criar uma nova data para evitar problemas de referência
        const saleDateCopy = new Date(saleDate);
        // Ajustar para o fuso horário local
        const timezoneOffset = saleDateCopy.getTimezoneOffset() * 60000;
        const localISOTime = new Date(saleDateCopy.getTime() - timezoneOffset).toISOString().slice(0, 19).replace('T', ' ');
        
        // Usar a data formatada como string ISO
        sale.createdAt = new Date(localISOTime);
        
        sales.push(sale);
      }

      // Salvar vendas no banco de dados
      await this.salesRepository.save(sales);
      
      console.log(`Dados de exemplo criados com sucesso! ${sales.length} vendas adicionadas.`);
      return { 
        message: 'Dados de exemplo criados com sucesso', 
        count: sales.length 
      };
      
    } catch (error) {
      console.error('Erro ao criar dados de exemplo:', error);
      throw new Error('Falha ao criar dados de exemplo');
    }
  }
}
