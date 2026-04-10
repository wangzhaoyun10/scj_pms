/**
 * 工作台模块
 */

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkbenchController } from './workbench.controller';
import { WorkbenchService } from './workbench.service';
import { User } from './entities/user.entity';
import { UserRole } from './entities/user-role.entity';
import { Project } from './entities/project.entity';
import { TodoItem } from './entities/todo-item.entity';
import { WorkHour } from './entities/work-hour.entity';
import { PerformanceMetric } from './entities/performance-metric.entity';
import { ProjectFollow } from './entities/project-follow.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      UserRole,
      Project,
      TodoItem,
      WorkHour,
      PerformanceMetric,
      ProjectFollow,
    ]),
  ],
  controllers: [WorkbenchController],
  providers: [WorkbenchService],
})
export class WorkbenchModule {}
