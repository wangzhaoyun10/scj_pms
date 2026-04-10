import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmployeeLevel } from './entities/employee-level.entity';

@Injectable()
export class EmployeeLevelService {
  constructor(
    @InjectRepository(EmployeeLevel)
    private employeeLevelRepository: Repository<EmployeeLevel>,
  ) {}

  async findAll(search?: string): Promise<EmployeeLevel[]> {
    const queryBuilder = this.employeeLevelRepository.createQueryBuilder('level');

    if (search) {
      queryBuilder.where(
        'level.name LIKE :search OR level.code LIKE :search',
        { search: `%${search}%` },
      );
    }

    return queryBuilder.orderBy('level.sort_order', 'ASC').getMany();
  }

  async findOne(id: string): Promise<EmployeeLevel | null> {
    return this.employeeLevelRepository.findOne({ where: { id } });
  }

  async create(employeeLevel: Partial<EmployeeLevel>): Promise<EmployeeLevel> {
    const newLevel = this.employeeLevelRepository.create(employeeLevel);
    return this.employeeLevelRepository.save(newLevel);
  }

  async update(
    id: string,
    employeeLevel: Partial<EmployeeLevel>,
  ): Promise<EmployeeLevel | null> {
    await this.employeeLevelRepository.update(id, employeeLevel);
    return this.findOne(id);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.employeeLevelRepository.delete(id);
    return result.affected > 0;
  }
}
