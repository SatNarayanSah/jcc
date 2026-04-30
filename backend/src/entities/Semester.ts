import { Entity, Column, ManyToOne } from "typeorm";
import { TenantBaseEntity } from "./TenantBaseEntity";
import { AcademicYear } from "./AcademicYear";

@Entity("semesters")
export class Semester extends TenantBaseEntity {
  @ManyToOne(() => AcademicYear)
  academicYear: AcademicYear;

  @Column()
  name: string; // e.g. "First Semester"

  @Column()
  number: number;

  @Column({ type: "date" })
  startDate: string;

  @Column({ type: "date" })
  endDate: string;

  @Column({ type: "enum", enum: ["semester", "annual"] })
  type: string;

  @Column({ default: false })
  isCurrent: boolean;
}
