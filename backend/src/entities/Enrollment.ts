import { Entity, Column, ManyToOne, OneToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { Application } from "./Application";
import { User } from "./User";
import { Program } from "./Program";
import { AcademicYear } from "./AcademicYear";
import { Section } from "./Section";

@Entity("enrollments")
export class Enrollment extends BaseEntity {
  @OneToOne(() => Application)
  @JoinColumn()
  application: Application;

  @ManyToOne(() => User)
  student: User;

  @ManyToOne(() => Program)
  program: Program;

  @ManyToOne(() => AcademicYear)
  academicYear: AcademicYear;

  @Column({ unique: true })
  rollNumber: string;

  @Column({ unique: true })
  collegeRegNo: string;

  @Column()
  currentYear: number;

  @Column({ nullable: true })
  currentSemester: number;

  @ManyToOne(() => Section, { nullable: true })
  section: Section;

  @Column({ nullable: true })
  bloodGroup: string;

  @Column({ nullable: true })
  medicalConditions: string;

  @Column({ nullable: true })
  emergencyContact: string;

  @Column({
    type: "enum",
    enum: ["active", "inactive", "graduated", "transferred", "expelled"],
    default: "active",
  })
  status: string;

  @Column({ nullable: true })
  scholarshipId: string;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  enrolledAt: Date;
}
