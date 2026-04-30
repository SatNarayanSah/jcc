import { Entity, Column, ManyToOne, OneToOne, JoinColumn } from "typeorm";
import { TenantBaseEntity } from "./TenantBaseEntity";
import { Application } from "./Application";
import { User } from "./User";
import { Program } from "./Program";
import { AcademicYear } from "./AcademicYear";
import { Section } from "./Section";
import { Semester } from "./Semester";

@Entity("enrollments")
export class Enrollment extends TenantBaseEntity {
  @OneToOne(() => Application)
  @JoinColumn()
  application: Application;

  @ManyToOne(() => User)
  student: User;

  @ManyToOne(() => Program)
  program: Program;

  @ManyToOne(() => AcademicYear)
  academicYear: AcademicYear;

  @ManyToOne(() => Semester, { nullable: true })
  semester: Semester;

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
    enum: ["enrolled", "dropped", "completed", "active", "inactive", "graduated", "transferred", "expelled"],
    default: "enrolled",
  })
  status: string;

  @Column({ nullable: true })
  scholarshipId: string;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  enrolledAt: Date;
}
