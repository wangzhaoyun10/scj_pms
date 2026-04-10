/**
 * 工作台服务
 * 提供工作台数据查询和统计功能
 */

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TodoItem } from './entities/todo-item.entity';
import { Project } from './entities/project.entity';
import { ProjectFollow } from './entities/project-follow.entity';
import { WorkHour } from './entities/work-hour.entity';
import { PerformanceMetric } from './entities/performance-metric.entity';
import { User } from './entities/user.entity';

@Injectable()
export class WorkbenchService {
  constructor(
    @InjectRepository(TodoItem)
    private readonly todoItemRepository: Repository<TodoItem>,
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,
    @InjectRepository(ProjectFollow)
    private readonly projectFollowRepository: Repository<ProjectFollow>,
    @InjectRepository(WorkHour)
    private readonly workHourRepository: Repository<WorkHour>,
    @InjectRepository(PerformanceMetric)
    private readonly performanceMetricRepository: Repository<PerformanceMetric>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  /**
   * 获取待办列表
   */
  async getTodoList(role: string, page: number = 1, pageSize: number = 10) {
    const typeFilter = this.getTodoTypesByRole(role);
    
    const queryBuilder = this.todoItemRepository.createQueryBuilder('todo');
    
    if (typeFilter.length > 0) {
      queryBuilder.where('todo.type IN (:...types)', { types: typeFilter });
    }
    
    queryBuilder.andWhere('todo.status = :status', { status: 'pending' });
    queryBuilder.orderBy('todo.createdAt', 'DESC');
    
    const total = await queryBuilder.getCount();
    const list = await queryBuilder
      .skip((page - 1) * pageSize)
      .take(pageSize)
      .getMany();

    return {
      total,
      list: list.map(todo => ({
        id: todo.id,
        initiator: todo.initiatorName,
        type: todo.type,
        projectName: todo.projectName,
        description: todo.description,
        urgency: todo.urgency,
        time: this.formatTime(todo.createdAt),
        timestamp: todo.createdAt,
        amount: todo.amount,
        status: todo.status,
      })),
    };
  }

  /**
   * 获取关注项目（决策领导）
   */
  async getFollowedProjects() {
    const follows = await this.projectFollowRepository
      .createQueryBuilder('follow')
      .leftJoinAndSelect('follow.project', 'project')
      .leftJoinAndSelect('project.projectManager', 'manager')
      .getMany();

    const projects = follows.map(follow => follow.project).filter(p => p);
    
    return projects.map(project => ({
      projectId: project.id,
      projectName: project.projectName,
      projectManager: project.projectManager?.realName || '未指定',
      contractAmount: Number(project.contractAmount) || 0,
      budget: Number(project.budgetAmount) || 0,
      currentStage: project.currentStage || '',
      actualProgress: Number(project.actualProgress) || 0,
      plannedProgress: Number(project.plannedProgress) || 0,
      remainingDays: this.calculateRemainingDays(project.endDate),
      receivedAmount: Number(project.receivedAmount) || 0,
      actualCost: Number(project.actualCost) || 0,
      status: this.calculateProjectStatus(project),
    }));
  }

  /**
   * 获取我的项目（项目经理/员工）
   */
  async getMyProjects(role: string) {
    if (role === 'pm') {
      const projects = await this.projectRepository
        .createQueryBuilder('project')
        .leftJoinAndSelect('project.projectManager', 'manager')
        .where('project.status = :status', { status: 'active' })
        .getMany();

      return projects.map(project => ({
        projectId: project.id,
        projectName: project.projectName,
        actualProgress: Number(project.actualProgress) || 0,
        plannedProgress: Number(project.plannedProgress) || 0,
        remainingDays: this.calculateRemainingDays(project.endDate),
        receivedAmount: Number(project.receivedAmount) || 0,
        contractAmount: Number(project.contractAmount) || 0,
        actualCost: Number(project.actualCost) || 0,
        budget: Number(project.budgetAmount) || 0,
        status: this.calculateProjectStatus(project),
        currentStage: project.currentStage || '',
        myRole: '项目经理',
      }));
    } else {
      const projects = await this.projectRepository
        .createQueryBuilder('project')
        .where('project.status = :status', { status: 'active' })
        .getMany();

      return projects.map(project => ({
        projectId: project.id,
        projectName: project.projectName,
        currentStage: project.currentStage || '',
        myRole: '项目成员',
        actualProgress: Number(project.actualProgress) || 0,
        plannedProgress: Number(project.plannedProgress) || 0,
        remainingDays: this.calculateRemainingDays(project.endDate),
        status: this.calculateProjectStatus(project),
      }));
    }
  }

  /**
   * 获取部门项目
   */
  async getDeptProjects() {
    const projects = await this.projectRepository
      .createQueryBuilder('project')
      .where('project.status = :status', { status: 'active' })
      .getMany();

    return projects.map(project => ({
      projectId: project.id,
      projectName: project.projectName,
      actualProgress: Number(project.actualProgress) || 0,
      plannedProgress: Number(project.plannedProgress) || 0,
      remainingDays: this.calculateRemainingDays(project.endDate),
      receivedAmount: Number(project.receivedAmount) || 0,
      contractAmount: Number(project.contractAmount) || 0,
      actualCost: Number(project.actualCost) || 0,
      budget: Number(project.budgetAmount) || 0,
      status: this.calculateProjectStatus(project),
    }));
  }

  /**
   * 获取协作项目
   */
  async getCollabProjects() {
    const projects = await this.projectRepository
      .createQueryBuilder('project')
      .where('project.status = :status', { status: 'active' })
      .getMany();

    return projects.map(project => ({
      projectId: project.id,
      projectName: project.projectName,
      leadingDept: '其他部门',
      myModule: '协作模块',
      actualProgress: Number(project.actualProgress) || 0,
      plannedProgress: Number(project.plannedProgress) || 0,
      remainingDays: this.calculateRemainingDays(project.endDate),
      status: this.calculateProjectStatus(project),
    }));
  }

  /**
   * 获取工时分析
   */
  async getWorkHourAnalysis(type: string, year: number) {
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31);

    // 对于employee角色，返回所有工时数据（因为需要显示项目工时分布）
    const workHours = await this.workHourRepository
      .createQueryBuilder('wh')
      .where('wh.workDate >= :startDate', { startDate })
      .andWhere('wh.workDate <= :endDate', { endDate })
      .getMany();

    const yearProjectHours = workHours.reduce((sum, wh) => sum + Number(wh.projectHours), 0);
    const yearManageHours = workHours.reduce((sum, wh) => sum + Number(wh.manageHours), 0);
    const effectiveRatio = yearProjectHours + yearManageHours > 0 
      ? Math.round((yearProjectHours / (yearProjectHours + yearManageHours)) * 100)
      : 0;

    const monthlyData = await this.getMonthlyWorkHours(year);
    const personnelData = await this.getPersonnelWorkHours(year);
    const projectData = await this.getProjectWorkHours(year);

    return {
      yearProjectHours,
      yearManageHours,
      effectiveRatio,
      monthlyData: type === 'leader' ? monthlyData : undefined,
      personnelData: type === 'dept' ? personnelData : undefined,
      projectData: type === 'employee' ? projectData : undefined,
    };
  }

  /**
   * 获取业绩概览
   */
  async getPerformanceOverview(type: string) {
    const metrics = await this.performanceMetricRepository
      .createQueryBuilder('metric')
      .where('metric.scope = :scope', { scope: type === 'leader' ? 'company' : 'dept' })
      .getMany();

    return {
      metrics: metrics.map(metric => ({
        name: metric.metricName,
        value: Number(metric.metricValue),
        unit: metric.metricUnit,
        trend: metric.trend,
        changeRate: Number(metric.changeRate),
        isAbnormal: metric.isAbnormal,
        note: metric.note,
      })),
    };
  }

  /**
   * 切换角色
   */
  async switchRole(targetRole: string) {
    return {
      success: true,
      message: '角色切换成功',
    };
  }

  /**
   * 根据角色获取待办类型
   */
  private getTodoTypesByRole(role: string): string[] {
    const typeMap: Record<string, string[]> = {
      leader: ['投标审批', '合同审批'],
      pm: ['工时审批', '里程碑审批', '会议通知'],
      dept: ['投标审批', '合同审批', '工时审批', '里程碑审批', '会议通知'],
      employee: ['会议通知'],
    };
    return typeMap[role] || [];
  }

  /**
   * 格式化时间
   */
  private formatTime(date: Date): string {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) {
      return `${minutes}分钟前`;
    } else if (hours < 24) {
      return `${hours}小时前`;
    } else if (days < 7) {
      return `${days}天前`;
    } else {
      return date.toLocaleDateString('zh-CN');
    }
  }

  /**
   * 计算剩余天数
   */
  private calculateRemainingDays(endDate: Date | null): number {
    if (!endDate) return 0;
    const now = new Date();
    const diff = endDate.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diff / 86400000));
  }

  /**
   * 计算项目状态
   */
  private calculateProjectStatus(project: Project): string {
    const actualProgress = Number(project.actualProgress) || 0;
    const plannedProgress = Number(project.plannedProgress) || 0;
    
    if (actualProgress < plannedProgress - 10) {
      return 'risk';
    } else if (actualProgress < plannedProgress - 5) {
      return 'warning';
    } else {
      return 'normal';
    }
  }

  /**
   * 获取月度工时数据
   */
  private async getMonthlyWorkHours(year: number) {
    const months = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
    const result = [];

    for (const month of months) {
      const startDate = new Date(year, parseInt(month) - 1, 1);
      const endDate = new Date(year, parseInt(month), 0);

      const workHours = await this.workHourRepository
        .createQueryBuilder('wh')
        .where('wh.workDate >= :startDate', { startDate })
        .andWhere('wh.workDate <= :endDate', { endDate })
        .getMany();

      const projectHours = workHours.reduce((sum, wh) => sum + Number(wh.projectHours), 0);
      const manageHours = workHours.reduce((sum, wh) => sum + Number(wh.manageHours), 0);

      result.push({ month, projectHours, manageHours });
    }

    return result;
  }

  /**
   * 获取人员工时数据
   */
  private async getPersonnelWorkHours(year: number) {
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31);

    const workHours = await this.workHourRepository
      .createQueryBuilder('wh')
      .leftJoinAndSelect('wh.user', 'user')
      .where('wh.workDate >= :startDate', { startDate })
      .andWhere('wh.workDate <= :endDate', { endDate })
      .getMany();

    const personnelMap = new Map<string, { projectHours: number; manageHours: number }>();

    for (const wh of workHours) {
      const userName = wh.user?.realName || '未知';
      if (!personnelMap.has(userName)) {
        personnelMap.set(userName, { projectHours: 0, manageHours: 0 });
      }
      const data = personnelMap.get(userName)!;
      data.projectHours += Number(wh.projectHours);
      data.manageHours += Number(wh.manageHours);
    }

    return Array.from(personnelMap.entries()).map(([name, data]) => ({
      name,
      projectHours: data.projectHours,
      manageHours: data.manageHours,
    }));
  }

  /**
   * 获取项目工时数据
   */
  private async getProjectWorkHours(year: number) {
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31);

    const workHours = await this.workHourRepository
      .createQueryBuilder('wh')
      .leftJoinAndSelect('wh.project', 'project')
      .where('wh.workDate >= :startDate', { startDate })
      .andWhere('wh.workDate <= :endDate', { endDate })
      .getMany();

    const projectMap = new Map<string, { projectHours: number; manageHours: number }>();

    for (const wh of workHours) {
      const projectName = wh.project?.projectName || '其他';
      if (!projectMap.has(projectName)) {
        projectMap.set(projectName, { projectHours: 0, manageHours: 0 });
      }
      const data = projectMap.get(projectName)!;
      data.projectHours += Number(wh.projectHours);
      data.manageHours += Number(wh.manageHours);
    }

    return Array.from(projectMap.entries()).map(([projectName, data]) => ({
      projectName,
      projectHours: data.projectHours,
      manageHours: data.manageHours,
    }));
  }
}
