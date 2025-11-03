import { Controller, Post, UseGuards, HttpStatus, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { SampleDataService } from '../services/sample-data.service';
import { JwtAuthGuard } from '../../../auth/guards/jwt-auth.guard';

@ApiTags('sample-data')
@Controller('sample-data')
export class SampleDataController {
  constructor(private readonly sampleDataService: SampleDataService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Cria dados de exemplo para teste' })
  @ApiResponse({ 
    status: 201, 
    description: 'Dados de exemplo criados com sucesso',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string', example: 'Dados de exemplo criados com sucesso' },
        count: { type: 'number', example: 50 }
      }
    }
  })
  @ApiResponse({ status: 400, description: 'Já existem dados no banco' })
  async create() {
    return this.sampleDataService.createSampleData();
  }
}
