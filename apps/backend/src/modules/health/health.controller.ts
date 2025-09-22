import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  @Get()
  @ApiOperation({ summary: 'Verificar estado del sistema' })
  @ApiResponse({ status: 200, description: 'Sistema funcionando correctamente' })
  check() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'SGM Maintenance System',
      version: '1.0.0'
    };
  }
}
