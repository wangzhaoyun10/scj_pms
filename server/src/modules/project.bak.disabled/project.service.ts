/**
 * 项目管理服务
 */

import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project, ProjectStatus, ProjectType } from './entities/project.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectListDto } from './dto/project-list.dto';
import { ProjectStatisticsDto } from './dto/project-statistics.dto';

@Injectable()
export class ProjectService {
  constructor(
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,
  ) {}

  /**
   * 获取项目列表
   */
  async getProjectList(query: ProjectListDto) {
    const {
      page = 1,
      pageSize = 10,
      keyword,
      projectType,
      projectStatus,
      managerId,
      customerId,
      startDate,
      endDate,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = query;

    const queryBuilder = this.projectRepository.createQueryBuilder('project');

    // 关键词搜索
    if (keyword) {
      queryBuilder.andWhere(
        '(project.projectName LIKE :keyword OR project.projectCode LIKE :keyword)',
        { keyword: `%${keyword}%` },
      );
    }

    // 项目类型筛选
    if (projectType) {
      queryBuilder.andWhere('project.projectType = :projectType', { projectType });
    }

    // 项目状态筛选
    if (projectStatus) {
      queryBuilder.andWhere('project.projectStatus = :projectStatus', { projectStatus });
    }

    // 项目经理筛选
    if (managerId) {
      queryBuilder.andWhere('project.managerId = :managerId', { managerId });
    }

    // 客户筛选
    if (customerId) {
      queryBuilder.andWhere('project.customerId = :customerId', { customerId });
    }

    // 时间范围筛选
    if (startDate) {
      queryBuilder.andWhere('project.startDate >= :startDate', { startDate });
    }
    if (endDate) {
      queryBuilder.andWhere('project.endDate <= :endDate', { endDate });
    }

    // 排序
    const order = sortOrder.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';
    queryBuilder.orderBy(`project.${sortBy}`, order);

    // 分页
    const skip = (page - 1) * pageSize;
    queryBuilder.skip(skip).take(pageSize);

    // 关联查询
    queryBuilder
      .leftJoinAndSelect('project.manager', 'manager')
      .leftJoinAndSelect('project.customer', 'customer');

    const [list, total] = await queryBuilder.getManyAndCount();

    return {
      list,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  }

  /**
   * 获取项目详情
   */
  async getProjectDetail(id: string) {
    const project = await this.projectRepository.findOne({
      where: { id },
      relations: ['manager', 'customer', 'members', 'milestones', 'budgets'],
    });

    if (!project) {
      throw new NotFoundException('项目不存在');
    }

    return project;
  }

  /**
   * 创建项目
   */
  async createProject(createProjectDto: CreateProjectDto, userId: string) {
    // 检查项目编号是否已存在
    const existingProject = await this.projectRepository.findOne({
      where: { projectCode: createProjectDto.projectCode },
    });

    if (existingProject) {
      throw new BadRequestException('项目编号已存在');
    }

    const project = this.projectRepository.create({
      ...createProjectDto,
      createdBy: userId,
      updatedBy: userId,
    });

    return await this.projectRepository.save(project);
  }

  /**
   * 更新项目
   */
  async updateProject(id: string, updateProjectDto: UpdateProjectDto, userId: string) {
    const project = await this.getProjectDetail(id);

    // 如果更新项目编号，检查是否已存在
    if (updateProjectDto.projectCode && updateProjectDto.projectCode !== project.projectCode) {
      const existingProject = await this.projectRepository.findOne({
        where: { projectCode: updateProjectDto.projectCode },
      });

      if (existingProject) {
        throw new BadRequestException('项目编号已存在');
      }
    }

    Object.assign(project, updateProjectDto, { updatedBy: userId });

    return await this.projectRepository.save(project);
  }

  /**
   * 删除项目
   */
  async deleteProject(id: string) {
    const project = await this.getProjectDetail(id);

    // 检查项目状态，进行中的项目不能删除
    if (project.projectStatus === ProjectStatus.IN_PROGRESS) {
      throw new BadRequestException('进行中的项目不能删除');
    }

    await this.projectRepository.remove(project);
  }

  /**
   * 更新项目状态
   */
  async updateProjectStatus(id: string, status: ProjectStatus, userId: string) {
    const project = await this.getProjectDetail(id);

    project.projectStatus = status;
    project.updatedBy = userId;

    return await this.projectRepository.save(project);
  }

  /**
   * 获取项目统计信息
   */
  async getProjectStatistics(id: string): Promise<ProjectStatisticsDto> {
    const project = await this.getProjectDetail(id);

    // 计算总体进度
    const totalProgress = project.actualProgress;

    // 计算预算使用率
    const budgetUsage = project.budgetAmount
      ? (project.actualCost / project.budgetAmount) * 100
      : 0;

    // 计算成本效率
    const costEfficiency = project.budgetAmount
      ? (project.budgetAmount - project.actualCost) / project.budgetAmount * 100
      : 100;

    // 计算时间效率
    const timeEfficiency = project.plannedEndDate
      ? ((new Date(project.plannedEndDate).getTime() - new Date(project.startDate).getTime()) /
         (new Date(project.endDate).getTime() - new Date(project.startDate).getTime())) * 100
      : 100;

    // 统计里程碑
    const totalMilestones = project.milestones.length;
    const completedMilestones = project.milestones.filter(
      (m) => m.status === 'completed',
    ).length;

    // 计算风险等级
    let riskLevel: 'low' | 'medium' | 'high' = 'low';
    if (budgetUsage > 90 || totalProgress < project.plannedProgress * 0.8) {
      riskLevel = 'high';
    } else if (budgetUsage > 75 || totalProgress < project.plannedProgress * 0.9) {
      riskLevel = 'medium';
    }

    // 计算健康状态
    let healthStatus: 'excellent' | 'good' | 'fair' | 'poor' = 'excellent';
    if (riskLevel === 'high' || costEfficiency < 70) {
      healthStatus = 'poor';
    } else if (riskLevel === 'medium' || costEfficiency < 85) {
      healthStatus = 'fair';
    } else if (costEfficiency < 95) {
      healthStatus = 'good';
    }

    return {
      totalProgress,
      budgetUsage: Math.round(budgetUsage),
      costEfficiency: Math.round(costEfficiency),
      timeEfficiency: Math.round(timeEfficiency),
      memberCount: project.members.length,
      completedMilestones,
      totalMilestones,
      riskLevel,
      healthStatus,
    };
  }

  /**
   * 搜索项目
   */
  async searchProjects(keyword: string) {
    return await this.projectRepository.find({
      where: [
        { projectName: Like(`%${keyword}%`) },
        { projectCode: Like(`%${keyword}%`) },
      ],
      relations: ['manager', 'customer'],
      take: 20,
    });
  }
}