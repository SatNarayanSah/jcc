import { Entity, Column, ManyToOne } from "typeorm";
import { TenantBaseEntity } from "./TenantBaseEntity";
import { Program } from "./Program";
import { AcademicYear } from "./AcademicYear";
import { User } from "./User";

@Entity("sections")
export class Section extends TenantBaseEntity {
  @ManyToOne(() => Program)
  program: Program;

  @ManyToOne(() => AcademicYear)
  academicYear: AcademicYear;

  @Column()
  name: string; // e.g. "BCA Year 1 Section A"

  @Column()
  year: number;

  @Column({ nullable: true })
  semester: number;

  @ManyToOne(() => User, { nullable: true })
  classTeacher: User;

  @Column({ default: 60 })
  capacity: number;

  @Column({ default: true })
  isActive: boolean;
}
