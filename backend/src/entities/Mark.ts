import { Entity, Column, ManyToOne } from 'typeorm';
import { TenantBaseEntity } from "./TenantBaseEntity";
import { Student } from './Student';
import { Exam } from './Exam';
import { Course } from './Course';
import { Staff } from './Staff';

export enum MarkStatus {
  DRAFT = 'draft',
  SUBMITTED = 'submitted',
  VERIFIED = 'verified',
  LOCKED = 'locked',
}

@Entity('marks')
export class Mark extends TenantBaseEntity {
  @ManyToOne(() => Student)
  student: Student;

  @ManyToOne(() => Exam)
  exam: Exam;

  @ManyToOne(() => Course)
  course: Course;

  @ManyToOne(() => Staff, { nullable: true })
  enteredBy: Staff;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  theoryMarks: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  practicalMarks: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  internalMarks: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  externalMarks: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  totalMarks: number;

  @Column({ nullable: true })
  letterGrade: string;   // A+, A, B+, etc.

  @Column({ type: 'decimal', precision: 4, scale: 2, nullable: true })
  gradePoint: number;    // 4.0, 3.7, 3.3, etc.

  @Column({ nullable: true })
  remarks: string;       // Pass, Fail, Absent, Exempted

  @Column({ type: 'enum', enum: MarkStatus, default: MarkStatus.DRAFT })
  status: MarkStatus;

  @Column({ nullable: true })
  verifiedBy: string;

  @Column({ nullable: true })
  verifiedAt: Date;

  @Column({ nullable: true })
  graceMarks: number;
}
