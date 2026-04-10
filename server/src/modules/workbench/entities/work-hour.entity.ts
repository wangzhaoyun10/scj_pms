import {
  Entity,
  Column,
  PrimaryColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Project } from './project.entity';

@Entity('work_hours')
export class WorkHour {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @Column({ type: 'varchar', length: 36, name: 'user_id' })
  userId: string;

  @Column({ type: 'varchar', length: 36, nullable: true, name: 'project_id' })
  projectId: string;

  @Column({ type: 'date', name: 'work_date' })
  workDate: Date;

  @Column({ type: 'decimal', precision: 5, scale: 1, default: 0, name: 'project_hours' })
  projectHours: number;

  @Column({ type: 'decimal', precision: 5, scale: 1, default: 0, name: 'manage_hours' })
  manageHours: number;

  @Column({ type: 'varchar', length: 36, nullable: true, name: 'dept_id' })
  deptId: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Project)
  @JoinColumn({ name: 'project_id' })
  project: Project;
}
