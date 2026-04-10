import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExpenseItem } from './entities/expense-item.entity';

@Injectable()
export class ExpenseItemService {
  constructor(
    @InjectRepository(ExpenseItem)
    private readonly expenseItemRepository: Repository<ExpenseItem>,
  ) {}

  // 查询所有费用项目
  async findAll(): Promise<ExpenseItem[]> {
    return await this.expenseItemRepository.find({
      order: { sort_order: 'ASC', name: 'ASC' },
    });
  }

  // 根据ID查询
  async findById(id: string): Promise<ExpenseItem | null> {
    return await this.expenseItemRepository.findOne({ where: { id } });
  }

  // 创建费用项目
  async create(data: Partial<ExpenseItem>): Promise<ExpenseItem> {
    const newItem = this.expenseItemRepository.create({
      ...data,
      id: `EI${Date.now()}${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
    });
    return await this.expenseItemRepository.save(newItem);
  }

  // 更新费用项目
  async update(id: string, data: Partial<ExpenseItem>): Promise<ExpenseItem | null> {
    const item = await this.findById(id);
    if (!item) {
      return null;
    }
    Object.assign(item, data);
    return await this.expenseItemRepository.save(item);
  }

  // 删除费用项目
  async delete(id: string): Promise<boolean> {
    const result = await this.expenseItemRepository.delete(id);
    return result.affected > 0;
  }

  // 切换启用状态
  async toggleStatus(id: string): Promise<ExpenseItem | null> {
    const item = await this.findById(id);
    if (!item) {
      return null;
    }
    item.is_active = !item.is_active;
    return await this.expenseItemRepository.save(item);
  }
}
