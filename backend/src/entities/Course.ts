import { Entity, Column, ManyToOne } from 'typeorm';
import { TenantBaseEntity } from "./TenantBaseEntity";
import { Program } from './Program';
import { Department } from './Department';

@Entity('courses')
export class Course extends TenantBaseEntity {
  @ManyToOne(() => Program)
  program: Program;

  @ManyToOne(() => Department, { nullable: true })
  department: Department;

  @Column()
  name: string;

  @Column({ unique: true })
  code: string;

  @Column()
  year: number;

  @Column({ nullable: true })
  semester: number;

  @Column({ type: 'decimal', precision: 4, scale: 1, default: 3 })
  creditHours: number;

  @Column({ type: 'decimal', precision: 4, scale: 1, nullable: true })
  theoryCreditHours: number;

  @Column({ type: 'decimal', precision: 4, scale: 1, nullable: true })
  practicalCreditHours: number;

  @Column({ default: 100 })
  fullMarks: number;

  @Column({ default: 40 })
  passMarks: number;

  @Column({ default: 80 })
  theoryFullMarks: number;

  @Column({ default: 20 })
  internalFullMarks: number;

  @Column({ nullable: true })
  syllabusPath: string;  // PDF syllabus file path

  @Column({ nullable: true })
  prerequisiteCourseCode: string;

  @Column({ default: false })
  isElective: boolean;

  @Column({ default: true })
  isActive: boolean;
}
