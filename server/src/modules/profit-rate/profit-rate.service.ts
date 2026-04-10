import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StandardProfitRate } from './entities/standard-profit-rate.entity';

@Injectable()
export class ProfitRateService {
  constructor(
    @InjectRepository(StandardProfitRate)
    private profitRateRepository: Repository<StandardProfitRate>,
  ) {}

  async findAll(projectTypeId?: string): Promise<StandardProfitRate[]> {
    const queryBuilder = this.profitRateRepository.createQueryBuilder('rate');

    if (projectTypeId) {
      queryBuilder.where('rate.project_type_id = :projectTypeId', { projectTypeId });
    }

    return queryBuilder.getMany();
  }

  async findOne(id: string): Promise<StandardProfitRate | null> {
    return this.profitRateRepository.findOne({ where: { id } });
  }

  async create(profitRate: Partial<StandardProfitRate>): Promise<StandardProfitRate> {
    const newRate = this.profitRateRepository.create(profitRate);
    return this.profitRateRepository.save(newRate);
  }

  async update(
    id: string,
    profitRate: Partial<StandardProfitRate>,
  ): Promise<StandardProfitRate | null> {
    await this.profitRateRepository.update(id, profitRate);
    return this.findOne(id);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.profitRateRepository.delete(id);
    return result.affected > 0;
  }
}
