import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CatalogsService } from './catalogs.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('catalogs')
@Controller('catalogs')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class CatalogsController {
  constructor(private readonly catalogsService: CatalogsService) {}

  @Get('labor-codes')
  @ApiOperation({ summary: 'Obtener códigos de mano de obra' })
  async getLaborCodes() {
    return this.catalogsService.getLaborCodes();
  }

  @Get('material-codes')
  @ApiOperation({ summary: 'Obtener códigos de materiales' })
  async getMaterialCodes() {
    return this.catalogsService.getMaterialCodes();
  }

  @Get('regions')
  @ApiOperation({ summary: 'Obtener regiones' })
  async getRegions() {
    return this.catalogsService.getRegions();
  }
}
