import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WBSMilestoneController } from './wbs-milestone.controller';
import { WBSMilestoneService } from './wbs-milestone.service';
import { WBSMilestone } from './entities/wbs-milestone.entity';
import { BusinessSubcategory } from './entities/business-subcategory.entity';

@Module({
  imports: [TypeOrmModule.forFeature([WBSMilestone, BusinessSubcategory])],
  controllers: [WBSMilestoneController],
  providers: [WBSMilestoneService],
  exports: [WBSMilestoneService],
})
export class WBSMilestoneModule {}
