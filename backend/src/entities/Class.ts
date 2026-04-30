import { Entity, Column, ManyToOne } from 'typeorm';
import { BaseEntity } from './BaseEntity';
import { Program } from './Program';
import { AcademicYear } from './AcademicYear';
import { Staff } from './Staff';

@Entity('classes')
export class Class extends BaseEntity {
  @ManyToOne(() => Program)
  program: Program;

  @ManyToOne(() => AcademicYear)
  academicYear: AcademicYear;

  @Column()
  year: number;

  @Column({ nullable: true })
  semester: number;

  @Column()
  section: string;  // A, B, C

  @Column({ nullable: true })
  shift: string;    // morning, day, evening

  @Column({ default: 60 })
  capacity: number;

  @ManyToOne(() => Staff, { nullable: true })
  classTeacher: Staff;

  @Column({ nullable: true })
  roomNumber: string;
}
