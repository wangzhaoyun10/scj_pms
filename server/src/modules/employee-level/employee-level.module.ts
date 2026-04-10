import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeeLevelController } from './employee-level.controller';
import { EmployeeLevelService } from './employee-level.service';
import { EmployeeLevel } from './entities/employee-level.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EmployeeLevel])],
  controllers: [EmployeeLevelController],
  providers: [EmployeeLevelService],
  exports: [EmployeeLevelService],
})
export class EmployeeLevelModule {}
