import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { WBSMilestone } from './entities/wbs-milestone.entity';
import { BusinessSubcategory } from './entities/business-subcategory.entity';

export interface BatchOperationResult {
  success_count: number;
  failed_count: number;
  failed_items: Array<{
    index: number;
    error: string;
  }>;
}

@Injectable()
export class WBSMilestoneService {
  constructor(
    @InjectRepository(WBSMilestone)
    private wbsMilestoneRepository: Repository<WBSMilestone>,
    @InjectRepository(BusinessSubcategory)
    private businessSubcategoryRepository: Repository<BusinessSubcategory>,
    private dataSource: DataSource,
  ) {}

  // 获取WBS里程碑列表(按业务小类)
  async findAll(project_category_id: string): Promise<WBSMilestone[]> {
    return this.wbsMilestoneRepository.find({
      where: { project_category_id: project_category_id },
      order: {
        sort_order: 'ASC',
        created_at: 'DESC',
      },
    });
  }

  // 获取单个WBS里程碑
  async findOne(id: string): Promise<WBSMilestone | null> {
    return this.wbsMilestoneRepository.findOne({ where: { id } });
  }

  // 批量创建WBS里程碑
  async batchCreate(
    project_category_id: string,
    milestones: Partial<WBSMilestone>[],
  ): Promise<BatchOperationResult> {
    const results: BatchOperationResult = {
      success_count: 0,
      failed_count: 0,
      failed_items: [],
    };

    // 使用事务保证数据一致性
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      for (let i = 0; i < milestones.length; i++) {
        const milestone = milestones[i];

        try {
          const newMilestone = queryRunner.manager.create(WBSMilestone, {
            id: `WM${Date.now()}${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
            ...milestone,
            project_category_id: project_category_id,
          });
          await queryRunner.manager.save(newMilestone);
          results.success_count++;
        } catch (error) {
          results.failed_count++;
          results.failed_items.push({
            index: i,
            error: error instanceof Error ? error.message : 'Unknown error',
          });
        }
      }

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }

    return results;
  }

  // 更新WBS里程碑
  async update(
    id: string,
    milestone: Partial<WBSMilestone>,
  ): Promise<WBSMilestone | null> {
    await this.wbsMilestoneRepository.update(id, milestone);
    return this.findOne(id);
  }

  // 删除WBS里程碑
  async delete(id: string): Promise<{ success: boolean; message?: string }> {
    // TODO: 检查是否被项目引用
    // const referenced = await this.projectMilestoneRepository.findOne({
    //   where: { wbs_milestone_id: id },
    // });
    // if (referenced) {
    //   return {
    //     success: false,
    //     message: '该里程碑已被项目引用,无法删除',
    //   };
    // }

    const result = await this.wbsMilestoneRepository.delete(id);
    return { success: result.affected > 0 };
  }

  // 切换启用状态
  async toggleStatus(id: string): Promise<WBSMilestone | null> {
    const milestone = await this.findOne(id);
    if (!milestone) {
      return null;
    }

    milestone.is_active = !milestone.is_active;
    await this.wbsMilestoneRepository.save(milestone);
    return milestone;
  }

  // 获取业务小类列表
  async findAllSubcategories(isActive?: boolean): Promise<BusinessSubcategory[]> {
    const where: any = {};
    if (isActive !== undefined) {
      where.is_active = isActive;
    }

    return this.businessSubcategoryRepository.find({
      where,
      order: { created_at: 'DESC' },
    });
  }
}
