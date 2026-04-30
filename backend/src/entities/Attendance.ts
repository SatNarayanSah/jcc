import { Entity, Column, ManyToOne } from 'typeorm';
import { TenantBaseEntity } from "./TenantBaseEntity";
import { Student } from './Student';
import { Class } from './Class';
import { Course } from './Course';
import { Staff } from './Staff';

export enum AttendanceStatus {
  PRESENT = 'P',
  ABSENT = 'A',
  LATE = 'L',
  LEAVE = 'Lv',
}

@Entity('attendances')
export class Attendance extends TenantBaseEntity {
  @ManyToOne(() => Student)
  student: Student;

  @ManyToOne(() => Class)
  class: Class;

  @ManyToOne(() => Course, { nullable: true })
  course: Course;  // For subject-wise attendance

  @ManyToOne(() => Staff)
  markedBy: Staff;

  @Column()
  dateBS: string;  // e.g., "2081-05-15"

  @Column({ type: 'date' })
  dateAD: Date;

  @Column({ type: 'enum', enum: AttendanceStatus, default: AttendanceStatus.PRESENT })
  status: AttendanceStatus;

  @Column({ nullable: true })
  reason: string;

  @Column({ nullable: true })
  period: number;  // For period-wise attendance

  @Column({ default: false })
  isLocked: boolean;

  @Column({ nullable: true })
  editedBy: string;

  @Column({ nullable: true })
  editedAt: Date;
}
