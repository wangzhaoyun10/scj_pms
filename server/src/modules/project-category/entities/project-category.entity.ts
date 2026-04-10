import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';

@Entity('project_categories')
export class ProjectCategory {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @Column({ type: 'varchar', length: 50, unique: true })
  code: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'varchar', length: 36, nullable: true })
  parent_id: string | null;

  @ManyToOne(() => ProjectCategory, (category) => category.children)
  @JoinColumn({ name: 'parent_id' })
  parent: ProjectCategory;

  @OneToMany(() => ProjectCategory, (category) => category.parent)
  children: ProjectCategory[];

  @Column({ type: 'integer', nullable: true })
  level: number;

  @Column({ type: 'varchar', length: 20, default: 'active' })
  status: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'integer', default: 0 })
  sort_order: number;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;
}
