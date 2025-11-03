import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Sale } from '../entities/sale.entity';
import { SalesReportService } from './services/sales-report.service';
import { SalesReportController } from './controllers/sales-report.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Sale]),
  ],
  controllers: [SalesReportController],
  providers: [SalesReportService],
  exports: [SalesReportService],
})
export class ReportsModule {}
