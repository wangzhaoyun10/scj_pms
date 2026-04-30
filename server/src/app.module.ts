/**
 * 应用根模块
 * 简化版本，仅包含工作台模块和项目分类模块
 */

import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkbenchModule } from './modules/workbench/workbench.module';
import { ProjectCategoryModule } from './modules/project-category/project-category.module';
import { EmployeeLevelModule } from './modules/employee-level/employee-level.module';
import { ProfitRateModule } from './modules/profit-rate/profit-rate.module';
import { WBSMilestoneModule } from './modules/wbs-milestone/wbs-milestone.module';
import { ExpenseItemModule } from './modules/expense-item/expense-item.module';

@Module({
  imports: [
    // 配置模块
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),

    // TypeORM数据库配置
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST', 'localhost'),
        port: configService.get('DB_PORT', 5432),
        username: configService.get('DB_USERNAME', 'postgres'),
        password: configService.get('DB_PASSWORD', 'password'),
        database: configService.get('DB_DATABASE', 'scj_pms'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: false, // 关闭自动同步
        logging: configService.get('DB_LOGGING', 'false') === 'true',
        ssl: configService.get('DB_SSL', 'false') === 'true' ? {
          rejectUnauthorized: false,
        } : false,
      }),
      inject: [ConfigService],
    }),

    // 工作台模块
    WorkbenchModule,

    // 项目分类模块
    ProjectCategoryModule,

    // 工时成本模块
    EmployeeLevelModule,

    // 标准毛利率模块
    ProfitRateModule,

    // WBS里程碑模块
    WBSMilestoneModule,

    // 费用项目模块
    ExpenseItemModule,
  ],
})
export class AppModule {}
