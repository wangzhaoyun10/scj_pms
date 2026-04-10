/**
 * 项目实体
 */

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Customer } from '../../sales/entities/customer.entity';
import { Milestone } from './milestone.entity';
import { Budget } from './budget.entity';
import { ProjectMember } from './project-member.entity';

export enum ProjectStatus {
  PLANNING = 'planning', // 策划中
  IN_PROGRESS = 'in_progress', // 进行中
  PAUSED = 'paused', // 暂停
  COMPLETED = 'completed', // 已完成
  CANCELLED = 'cancelled', // 已取消
}

export enum ProjectType {
  SOFTWARE = 'software', // 软件项目
  PLANNING = 'planning', // 规划项目
  DESIGN = 'design', // 设计项目
  CONSTRUCTION = 'construction', // 建设项目
  CONSULTING = 'consulting', // 咨询项目
}

export enum ProjectPriority {
  LOW = 'low', // 低
  MEDIUM = 'medium', // 中
  HIGH = 'high', // 高
  URGENT = 'urgent', // 紧急
}

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, length: 50 })
  projectCode: string;

  @Column({ length: 200 })
  projectName: string;

  @Column({
    type: 'enum',
    enum: ProjectType,
    default: ProjectType.SOFTWARE,
  })
  projectType: ProjectType;

  @Column({
    type: 'enum',
    enum: ProjectStatus,
    default: ProjectStatus.PLANNING,
  })
  projectStatus: ProjectStatus;

  @Column({
    type: 'enum',
    enum: ProjectPriority,
    default: ProjectPriority.MEDIUM,
  })
  priority: ProjectPriority;

  @Column({ name: 'manager_id' })
  managerId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'manager_id' })
  manager: User;

  @Column({ name: 'customer_id', nullable: true })
  customerId: string;

  @ManyToOne(() => Customer)
  @JoinColumn({ name: 'customer_id' })
  customer: Customer;

  @Column({ type: 'decimal', precision: 18, scale: 2, nullable: true })
  contractAmount: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, nullable: true })
  budgetAmount: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, nullable: true })
  actualCost: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, nullable: true })
  actualRevenue: number;

  @Column({ type: 'date', nullable: true })
  startDate: Date;

  @Column({ type: 'date', nullable: true })
  endDate: Date;

  @Column({ name: 'planned_end_date', type: 'date', nullable: true })
  plannedEndDate: Date;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  actualProgress: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  plannedProgress: number;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'simple-array', nullable: true })
  tags: string[];

  @Column({ type: 'simple-array', nullable: true })
  attachments: string[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column({ name: 'created_by' })
  createdBy: string;

  @Column({ name: 'updated_by' })
  updatedBy: string;

  @OneToMany(() => ProjectMember, (member) => member.project)
  members: ProjectMember[];

  @OneToMany(() => Milestone, (milestone) => milestone.project)
  milestones: Milestone[];

  @OneToMany(() => Budget, (budget) => budget.project)
  budgets: Budget[];
}