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
import { EmployeeLevelService } from './employee-level.service';
import { EmployeeLevel } from './entities/employee-level.entity';

@Controller('employee-levels')
export class EmployeeLevelController {
  constructor(private readonly employeeLevelService: EmployeeLevelService) {}

  @Get()
  async findAll(@Query('search') search?: string): Promise<EmployeeLevel[]> {
    return this.employeeLevelService.findAll(search);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<EmployeeLevel | null> {
    return this.employeeLevelService.findOne(id);
  }

  @Post()
  async create(
    @Body() employeeLevel: Partial<EmployeeLevel>,
  ): Promise<EmployeeLevel> {
    return this.employeeLevelService.create(employeeLevel);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() employeeLevel: Partial<EmployeeLevel>,
  ): Promise<EmployeeLevel | null> {
    return this.employeeLevelService.update(id, employeeLevel);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<{ success: boolean }> {
    const success = await this.employeeLevelService.delete(id);
    return { success };
  }
}
