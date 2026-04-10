/**
 * 工作台控制器
 */

import { Controller, Get, Post, Query, Body } from '@nestjs/common';
import { WorkbenchService } from './workbench.service';

@Controller('workbench')
export class WorkbenchController {
  constructor(private readonly workbenchService: WorkbenchService) {}

  /**
   * 获取待办列表
   */
  @Get('todos')
  async getTodoList(
    @Query('role') role: string,
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
  ) {
    const data = await this.workbenchService.getTodoList(
      role,
      page ? parseInt(page) : 1,
      pageSize ? parseInt(pageSize) : 10,
    );
    return {
      code: 200,
      message: 'success',
      data,
      timestamp: Date.now(),
    };
  }

  /**
   * 获取关注项目（决策领导）
   */
  @Get('followed-projects')
  async getFollowedProjects() {
    const data = await this.workbenchService.getFollowedProjects();
    return {
      code: 200,
      message: 'success',
      data,
      timestamp: Date.now(),
    };
  }

  /**
   * 获取我的项目（项目经理/员工）
   */
  @Get('my-projects')
  async getMyProjects(@Query('role') role: string) {
    const data = await this.workbenchService.getMyProjects(role);
    return {
      code: 200,
      message: 'success',
      data,
      timestamp: Date.now(),
    };
  }

  /**
   * 获取部门项目
   */
  @Get('dept-projects')
  async getDeptProjects() {
    const data = await this.workbenchService.getDeptProjects();
    return {
      code: 200,
      message: 'success',
      data,
      timestamp: Date.now(),
    };
  }

  /**
   * 获取协作项目
   */
  @Get('collab-projects')
  async getCollabProjects() {
    const data = await this.workbenchService.getCollabProjects();
    return {
      code: 200,
      message: 'success',
      data,
      timestamp: Date.now(),
    };
  }

  /**
   * 获取工时分析
   */
  @Get('work-hours')
  async getWorkHourAnalysis(
    @Query('type') type: string,
    @Query('year') year?: string,
  ) {
    const data = await this.workbenchService.getWorkHourAnalysis(
      type,
      year ? parseInt(year) : new Date().getFullYear(),
    );
    return {
      code: 200,
      message: 'success',
      data,
      timestamp: Date.now(),
    };
  }

  /**
   * 获取业绩概览
   */
  @Get('performance')
  async getPerformanceOverview(@Query('type') type?: string) {
    const data = await this.workbenchService.getPerformanceOverview(type || 'leader');
    return {
      code: 200,
      message: 'success',
      data,
      timestamp: Date.now(),
    };
  }

  /**
   * 切换角色
   */
  @Post('switch-role')
  async switchRole(@Body() body: { targetRole: string }) {
    const data = await this.workbenchService.switchRole(body.targetRole);
    return {
      code: 200,
      message: 'success',
      data,
      timestamp: Date.now(),
    };
  }
}
