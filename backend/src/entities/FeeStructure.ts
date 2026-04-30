import { Entity, Column, ManyToOne } from 'typeorm';
import { TenantBaseEntity } from "./TenantBaseEntity";
import { Program } from './Program';

export enum FeeCategory {
  ADMISSION = 'admission',
  TUITION = 'tuition',
  EXAM_FORM = 'exam_form',
  EXAM_FEE = 'exam_fee',
  LIBRARY = 'library',
  LAB = 'lab',
  SPORTS = 'sports',
  CULTURAL = 'cultural',
  HOSTEL = 'hostel',
  TRANSPORT = 'transport',
  DEVELOPMENT = 'development',
  ID_CARD = 'id_card',
  STATIONERY = 'stationery',
  MIGRATION = 'migration',
  READMISSION = 'readmission',
  OTHER = 'other',
}

@Entity('fee_structures')
export class FeeStructure extends TenantBaseEntity {
  @ManyToOne(() => Program)
  program: Program;

  @Column({ type: 'enum', enum: FeeCategory })
  category: FeeCategory;

  @Column()
  name: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ nullable: true })
  year: number;

  @Column({ nullable: true })
  semester: number;

  @Column({ nullable: true })
  academicYearBS: string;

  @Column({ default: true })
  isActive: boolean;
}
