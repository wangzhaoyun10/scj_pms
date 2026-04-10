import {
  Entity,
  Column,
  PrimaryColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity('projects')
export class Project {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @Column({ type: 'varchar', length: 200, name: 'project_name' })
  projectName: string;

  @Column({ type: 'varchar', length: 50, nullable: true, name: 'project_code' })
  projectCode: string;

  @Column({ type: 'varchar', length: 36, nullable: true, name: 'project_manager_id' })
  projectManagerId: string;

  @Column({ type: 'varchar', length: 36, nullable: true, name: 'customer_id' })
  customerId: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true, name: 'contract_amount' })
  contractAmount: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true, name: 'budget_amount' })
  budgetAmount: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true, name: 'actual_cost' })
  actualCost: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true, name: 'received_amount' })
  receivedAmount: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0, name: 'actual_progress' })
  actualProgress: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0, name: 'planned_progress' })
  plannedProgress: number;

  @Column({ type: 'varchar', length: 100, nullable: true, name: 'current_stage' })
  currentStage: string;

  @Column({ type: 'varchar', length: 20, default: 'active' })
  status: string;

  @Column({ type: 'date', nullable: true, name: 'start_date' })
  startDate: Date;

  @Column({ type: 'date', nullable: true, name: 'end_date' })
  endDate: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'project_manager_id' })
  projectManager: User;
}
