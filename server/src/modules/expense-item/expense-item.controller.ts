import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Patch,
  Body,
  Param,
} from '@nestjs/common';
import { ExpenseItemService } from './expense-item.service';
import { ExpenseItem } from './entities/expense-item.entity';

@Controller('expense-items')
export class ExpenseItemController {
  constructor(private readonly expenseItemService: ExpenseItemService) {}

  // 获取费用项目列表
  @Get()
  async findAll(): Promise<{ success: boolean; data?: ExpenseItem[]; error?: string }> {
    try {
      const items = await this.expenseItemService.findAll();
      return { success: true, data: items };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : '获取列表失败',
      };
    }
  }

  // 创建费用项目
  @Post()
  async create(
    @Body() data: Partial<ExpenseItem>,
  ): Promise<{ success: boolean; data?: ExpenseItem; error?: string }> {
    try {
      const item = await this.expenseItemService.create(data);
      return { success: true, data: item };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : '创建失败',
      };
    }
  }

  // 更新费用项目
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() data: Partial<ExpenseItem>,
  ): Promise<{ success: boolean; data?: ExpenseItem; error?: string }> {
    try {
      const item = await this.expenseItemService.update(id, data);
      if (!item) {
        return { success: false, error: '费用项目不存在' };
      }
      return { success: true, data: item };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : '更新失败',
      };
    }
  }

  // 删除费用项目
  @Delete(':id')
  async delete(@Param('id') id: string): Promise<{ success: boolean; error?: string }> {
    try {
      const result = await this.expenseItemService.delete(id);
      if (!result) {
        return { success: false, error: '费用项目不存在' };
      }
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : '删除失败',
      };
    }
  }

  // 切换启用状态
  @Patch(':id/toggle-status')
  async toggleStatus(
    @Param('id') id: string,
  ): Promise<{ success: boolean; data?: ExpenseItem; error?: string }> {
    try {
      const item = await this.expenseItemService.toggleStatus(id);
      if (!item) {
        return { success: false, error: '费用项目不存在' };
      }
      return { success: true, data: item };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : '状态切换失败',
      };
    }
  }
}
