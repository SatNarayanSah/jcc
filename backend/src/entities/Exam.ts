import { Entity, Column, ManyToOne } from 'typeorm';
import { TenantBaseEntity } from "./TenantBaseEntity";
import { Program } from './Program';
import { AcademicYear } from './AcademicYear';

export enum ExamType {
  INTERNAL = 'internal',
  MID_TERM = 'mid_term',
  FINAL = 'final',
  BOARD = 'board',
  SUPPLEMENTARY = 'supplementary',
  BACK = 'back',
}

@Entity('exams')
export class Exam extends TenantBaseEntity {
  @Column()
  name: string;  // e.g., "First Semester Final Exam 2081"

  @ManyToOne(() => Program)
  program: Program;

  @ManyToOne(() => AcademicYear)
  academicYear: AcademicYear;

  @Column({ type: 'enum', enum: ExamType })
  examType: ExamType;

  @Column({ nullable: true })
  year: number;

  @Column({ nullable: true })
  semester: number;

  @Column()
  startDateBS: string;

  @Column()
  endDateBS: string;

  @Column({ type: 'date' })
  startDateAD: Date;

  @Column({ type: 'date' })
  endDateAD: Date;

  @Column()
  formFillStartDateBS: string;

  @Column()
  formFillEndDateBS: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  examFee: number;

  @Column({ default: false })
  isPublished: boolean;

  @Column({ default: false })
  resultsPublished: boolean;

  @Column({ nullable: true })
  examSchedule: string;  // JSON of subject-wise schedule
}
