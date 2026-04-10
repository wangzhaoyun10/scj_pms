import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { ProjectCategory } from './entities/project-category.entity';

@Injectable()
export class ProjectCategoryService {
  constructor(
    @InjectRepository(ProjectCategory)
    private projectCategoryRepository: Repository<ProjectCategory>,
  ) {}

  // 获取所有项目分类
  async findAll(search?: string): Promise<ProjectCategory[]> {
    const whereCondition = search
      ? [
          { name: Like(`%${search}%`) },
          { code: Like(`%${search}%`) },
        ]
      : {};

    const categories = await this.projectCategoryRepository.find({
      where: whereCondition,
      order: {
        sort_order: 'ASC',
        created_at: 'ASC',
      },
    });

    // 为每个分类添加父级分类名称
    const categoriesWithParentName = await Promise.all(
      categories.map(async (category) => {
        if (category.parent_id) {
          const parent = await this.projectCategoryRepository.findOne({
            where: { id: category.parent_id },
          });
          return {
            ...category,
            parent_name: parent ? parent.name : null,
          };
        }
        return {
          ...category,
          parent_name: null,
        };
      }),
    );

    return categoriesWithParentName;
  }

  // 根据ID获取项目分类
  async findOne(id: string): Promise<ProjectCategory> {
    return await this.projectCategoryRepository.findOne({
      where: { id },
      relations: ['parent', 'children'],
    });
  }

  // 创建项目分类
  async create(projectCategory: Partial<ProjectCategory>): Promise<ProjectCategory> {
    const newCategory = this.projectCategoryRepository.create(projectCategory);
    return await this.projectCategoryRepository.save(newCategory);
  }

  // 更新项目分类
  async update(id: string, projectCategory: Partial<ProjectCategory>): Promise<ProjectCategory> {
    await this.projectCategoryRepository.update(id, projectCategory);
    return await this.findOne(id);
  }

  // 删除项目分类
  async remove(id: string): Promise<void> {
    await this.projectCategoryRepository.delete(id);
  }

  // 获取树状结构
  async getTree(): Promise<ProjectCategory[]> {
    const allCategories = await this.projectCategoryRepository.find({
      order: {
        sort_order: 'ASC',
      },
    });

    // 构建树状结构
    const rootCategories = allCategories.filter((category) => !category.parent_id);
    
    const buildTree = (parent: ProjectCategory) => {
      const children = allCategories.filter((category) => category.parent_id === parent.id);
      if (children.length > 0) {
        parent.children = children.map((child) => buildTree(child));
      }
      return parent;
    };

    return rootCategories.map((root) => buildTree(root));
  }
}
