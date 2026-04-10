import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('wbs_milestones')
export class WBSMilestone {
  @PrimaryColumn({ type: 'varchar', length: 50 })
  id: string;

  @Column({ type: 'varchar', length: 36 })
  project_category_id: string;

  @Column({ type: 'int' })
  sort_order: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  wbs_code: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'text', nullable: true })
  deliverable: string;

  @Column({ type: 'boolean', default: false })
  has_stage_confirmation: boolean;

  @Column({ type: 'boolean', default: false })
  has_external_review: boolean;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  @Column({ type: 'int', nullable: true })
  duration_days: number;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;
}
