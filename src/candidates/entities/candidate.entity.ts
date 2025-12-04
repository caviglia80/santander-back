import { Entity, PrimaryGeneratedColumn, Column, Unique } from 'typeorm';
import { SeniorityLevel } from '@common/constants/seniority.constants';

@Entity('candidates')
@Unique(['name', 'surname'])
export class Candidate {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'varchar', length: 100 })
  surname: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  seniority: SeniorityLevel | null;

  @Column({ type: 'int', nullable: true })
  years: number | null;

  @Column({ type: 'boolean', nullable: true })
  availability: boolean | null;
}
