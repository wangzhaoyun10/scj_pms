import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Patch,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { WBSMilestoneService } from './wbs-milestone.service';
import { WBSMilestone } from './entities/wbs-milestone.entity';
import { BusinessSubcategory } from './entities/business-subcategory.entity';

@Controller('wbs-milestones')
export class WBSMilestoneController {
  constructor(private readonly wbsMilestoneService: WBSMilestoneService) {}

  // 获取WBS里程碑列表
  @Get()
  async findAll(
    @Query('project_category_id') businessSubcategoryId: string,
  ): Promise<{ success: boolean; data?: WBSMilestone[]; error?: string }> {
    try {
      const milestones = await this.wbsMilestoneService.findAll(businessSubcategoryId);
      return { success: true, data: milestones };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : '获取列表失败',
      };
    }
  }

  // 批量创建WBS里程碑
  @Post('batch')
  async batchCreate(
    @Body()
    body: {
      project_category_id: string;
      milestones: Partial<WBSMilestone>[];
    },
  ): Promise<{
    success: boolean;
    data?: any;
    error?: string;
  }> {
    try {
      const result = await this.wbsMilestoneService.batchCreate(
        body.project_category_id,
        body.milestones,
      );
      return { success: true, data: result };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : '批量创建失败',
      };
    }
  }

  // 更新WBS里程碑
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() milestone: Partial<WBSMilestone>,
  ): Promise<{ success: boolean; data?: WBSMilestone; error?: string }> {
    try {
      const updated = await this.wbsMilestoneService.update(id, milestone);
      if (!updated) {
        return { success: false, error: '里程碑不存在' };
      }
      return { success: true, data: updated };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : '更新失败',
      };
    }
  }

  // 删除WBS里程碑
  @Delete(':id')
  async delete(
    @Param('id') id: string,
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const result = await this.wbsMilestoneService.delete(id);
      return result;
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
  ): Promise<{ success: boolean; data?: WBSMilestone; error?: string }> {
    try {
      const updated = await this.wbsMilestoneService.toggleStatus(id);
      if (!updated) {
        return { success: false, error: '里程碑不存在' };
      }
      return { success: true, data: updated };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : '状态切换失败',
      };
    }
  }

  // 获取业务小类列表
  @Get('subcategories')
  async findAllSubcategories(
    @Query('is_active') isActive?: string,
  ): Promise<{ success: boolean; data?: BusinessSubcategory[]; error?: string }> {
    try {
      const active = isActive === 'true' ? true : isActive === 'false' ? false : undefined;
      const subcategories = await this.wbsMilestoneService.findAllSubcategories(active);
      return { success: true, data: subcategories };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : '获取列表失败',
      };
    }
  }
}
