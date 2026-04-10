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
import { ProjectCategoryService } from './project-category.service';
import { ProjectCategory } from './entities/project-category.entity';

@Controller('project-categories')
export class ProjectCategoryController {
  constructor(private readonly projectCategoryService: ProjectCategoryService) {}

  // 获取所有项目分类
  @Get()
  async findAll(@Query('search') search?: string) {
    try {
      const data = await this.projectCategoryService.findAll(search);
      return {
        success: true,
        data,
        message: '获取项目分类列表成功',
      };
    } catch (error) {
      return {
        success: false,
        data: [],
        message: `获取项目分类列表失败: ${error.message}`,
      };
    }
  }

  // 获取树状结构
  @Get('tree')
  async getTree() {
    try {
      const data = await this.projectCategoryService.getTree();
      return {
        success: true,
        data,
        message: '获取项目分类树成功',
      };
    } catch (error) {
      return {
        success: false,
        data: [],
        message: `获取项目分类树失败: ${error.message}`,
      };
    }
  }

  // 根据ID获取项目分类
  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      const data = await this.projectCategoryService.findOne(id);
      return {
        success: true,
        data,
        message: '获取项目分类成功',
      };
    } catch (error) {
      return {
        success: false,
        data: null,
        message: `获取项目分类失败: ${error.message}`,
      };
    }
  }

  // 创建项目分类
  @Post()
  async create(@Body() projectCategory: Partial<ProjectCategory>) {
    try {
      const data = await this.projectCategoryService.create(projectCategory);
      return {
        success: true,
        data,
        message: '创建项目分类成功',
      };
    } catch (error) {
      return {
        success: false,
        data: null,
        message: `创建项目分类失败: ${error.message}`,
      };
    }
  }

  // 更新项目分类
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() projectCategory: Partial<ProjectCategory>,
  ) {
    try {
      const data = await this.projectCategoryService.update(id, projectCategory);
      return {
        success: true,
        data,
        message: '更新项目分类成功',
      };
    } catch (error) {
      return {
        success: false,
        data: null,
        message: `更新项目分类失败: ${error.message}`,
      };
    }
  }

  // 删除项目分类
  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      await this.projectCategoryService.remove(id);
      return {
        success: true,
        data: null,
        message: '删除项目分类成功',
      };
    } catch (error) {
      return {
        success: false,
        data: null,
        message: `删除项目分类失败: ${error.message}`,
      };
    }
  }
}
