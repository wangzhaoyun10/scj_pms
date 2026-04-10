import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfitRateController } from './profit-rate.controller';
import { ProfitRateService } from './profit-rate.service';
import { StandardProfitRate } from './entities/standard-profit-rate.entity';

@Module({
  imports: [TypeOrmModule.forFeature([StandardProfitRate])],
  controllers: [ProfitRateController],
  providers: [ProfitRateService],
  exports: [ProfitRateService],
})
export class ProfitRateModule {}
