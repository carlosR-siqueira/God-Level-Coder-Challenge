import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { ExplorerService } from './explorer.service';

@ApiTags('explorer')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('explorer')
export class ExplorerController {
  constructor(private readonly explorerService: ExplorerService) {}

  @Post('query')
  @ApiOperation({ summary: 'Executa consulta ad-hoc com groupBy/metrics/filters' })
  async query(@Body() body: any) {
    return this.explorerService.runQuery(body);
  }
}


