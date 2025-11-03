import { Module } from '@nestjs/common';
import { SalesController } from './controllers/sales.controller';
import { SalesService } from './services/sales.service';
import { ReportsModule } from './reports/reports.module';
import { MetadataController } from './controllers/metadata.controller';
import { SharedModule } from '../../shared/shared.module';

@Module({
  imports: [
    SharedModule,
    ReportsModule,
  ],
  controllers: [SalesController, MetadataController],
  providers: [SalesService],
  exports: [SalesService],
})
export class SalesModule {}
