import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('standard_profit_rates')
export class StandardProfitRate {
  @PrimaryColumn({ type: 'varchar', length: 50 })
  id: string;

  @Column({ type: 'varchar', length: 50 })
  project_type_id: string;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  min_profit_rate: number;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  standard_profit_rate: number;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  max_profit_rate: number;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;
}
