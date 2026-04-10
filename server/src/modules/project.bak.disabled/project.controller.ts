/**
 * 项目管理控制器
 */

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
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ProjectService } from './project.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectListDto } from './dto/project-list.dto';
import { ProjectStatisticsDto } from './dto/project-statistics.dto';
import { Project } from './entities/project.entity';
import { ProjectStatus } from './entities/project.entity';

@ApiTags('项目管理')
@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  /**
   * 获取项目列表
   */
  @Get()
  @ApiOperation({ summary: '获取项目列表' })
  @ApiResponse({ status: 200, description: '成功获取项目列表' })
  async getProjectList(@Query() query: ProjectListDto) {
    return await this.projectService.getProjectList(query);
  }

  /**
   * 获取项目详情
   */
  @Get(':id')
  @ApiOperation({ summary: '获取项目详情' })
  @ApiResponse({ status: 200, description: '成功获取项目详情' })
  @ApiResponse({ status: 404, description: '项目不存在' })
  async getProjectDetail(@Param('id') id: string) {
    return await this.projectService.getProjectDetail(id);
  }

  /**
   * 创建项目
   */
  @Post()
  @ApiOperation({ summary: '创建项目' })
  @ApiResponse({ status: 201, description: '成功创建项目' })
  @ApiResponse({ status: 400, description: '请求参数错误' })
  async createProject(
    @Body() createProjectDto: CreateProjectDto,
    @Request() req,
  ) {
    const userId = req.user?.id || 'system';
    return await this.projectService.createProject(createProjectDto, userId);
  }

  /**
   * 更新项目
   */
  @Put(':id')
  @ApiOperation({ summary: '更新项目' })
  @ApiResponse({ status: 200, description: '成功更新项目' })
  @ApiResponse({ status: 404, description: '项目不存在' })
  async updateProject(
    @Param('id') id: string,
    @Body() updateProjectDto: UpdateProjectDto,
    @Request() req,
  ) {
    const userId = req.user?.id || 'system';
    return await this.projectService.updateProject(id, updateProjectDto, userId);
  }

  /**
   * 删除项目
   */
  @Delete(':id')
  @ApiOperation({ summary: '删除项目' })
  @ApiResponse({ status: 200, description: '成功删除项目' })
  @ApiResponse({ status: 404, description: '项目不存在' })
  @ApiResponse({ status: 400, description: '进行中的项目不能删除' })
  async deleteProject(@Param('id') id: string) {
    await this.projectService.deleteProject(id);
    return { message: '删除成功' };
  }

  /**
   * 更新项目状态
   */
  @Patch(':id/status')
  @ApiOperation({ summary: '更新项目状态' })
  @ApiResponse({ status: 200, description: '成功更新项目状态' })
  @ApiResponse({ status: 404, description: '项目不存在' })
  async updateProjectStatus(
    @Param('id') id: string,
    @Body('status') status: ProjectStatus,
    @Request() req,
  ) {
    const userId = req.user?.id || 'system';
    return await this.projectService.updateProjectStatus(id, status, userId);
  }

  /**
   * 获取项目统计信息
   */
  @Get(':id/statistics')
  @ApiOperation({ summary: '获取项目统计信息' })
  @ApiResponse({ status: 200, description: '成功获取项目统计信息' })
  @ApiResponse({ status: 404, description: '项目不存在' })
  async getProjectStatistics(@Param('id') id: string): Promise<ProjectStatisticsDto> {
    return await this.projectService.getProjectStatistics(id);
  }

  /**
   * 搜索项目
   */
  @Get('search/:keyword')
  @ApiOperation({ summary: '搜索项目' })
  @ApiResponse({ status: 200, description: '成功搜索项目' })
  async searchProjects(@Param('keyword') keyword: string) {
    return await this.projectService.searchProjects(keyword);
  }
}