import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { ProfitRateService } from './profit-rate.service';
import { StandardProfitRate } from './entities/standard-profit-rate.entity';

@Controller('profit-rates')
export class ProfitRateController {
  constructor(private readonly profitRateService: ProfitRateService) {}

  @Get()
  async findAll(@Query('projectTypeId') projectTypeId?: string): Promise<StandardProfitRate[]> {
    return this.profitRateService.findAll(projectTypeId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<StandardProfitRate | null> {
    return this.profitRateService.findOne(id);
  }

  @Post()
  async create(
    @Body() profitRate: Partial<StandardProfitRate>,
  ): Promise<StandardProfitRate> {
    return this.profitRateService.create(profitRate);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() profitRate: Partial<StandardProfitRate>,
  ): Promise<StandardProfitRate | null> {
    return this.profitRateService.update(id, profitRate);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<{ success: boolean }> {
    const success = await this.profitRateService.delete(id);
    return { success };
  }
}
