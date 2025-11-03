import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExplorerService } from './explorer.service';
import { ExplorerController } from './explorer.controller';
import { Sale } from '../sales/entities/sale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Sale])],
  providers: [ExplorerService],
  controllers: [ExplorerController],
})
export class ExplorerModule {}


