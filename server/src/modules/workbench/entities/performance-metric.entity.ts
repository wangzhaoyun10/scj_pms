import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity('performance_metrics')
export class PerformanceMetric {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @Column({ type: 'varchar', length: 100, name: 'metric_name' })
  metricName: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, name: 'metric_value' })
  metricValue: number;

  @Column({ type: 'varchar', length: 20, name: 'metric_unit' })
  metricUnit: string;

  @Column({ type: 'varchar', length: 10 })
  trend: string;

  @Column({ type: 'decimal', precision: 5, scale: 2, name: 'change_rate' })
  changeRate: number;

  @Column({ type: 'boolean', default: false, name: 'is_abnormal' })
  isAbnormal: boolean;

  @Column({ type: 'text', nullable: true })
  note: string;

  @Column({ type: 'varchar', length: 20 })
  scope: string;

  @Column({ type: 'varchar', length: 36, nullable: true, name: 'dept_id' })
  deptId: string;

  @Column({ type: 'date' })
  period: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
