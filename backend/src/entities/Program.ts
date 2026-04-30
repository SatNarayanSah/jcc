import { Entity, Column, ManyToOne } from "typeorm";
import { TenantBaseEntity } from "./TenantBaseEntity";
import { Department } from "./Department";

export enum GradingSystem {
  TU_ANNUAL = 'tu_annual',
  TU_SEMESTER = 'tu_semester',
  NEB = 'neb',
  KU = 'ku',
  PU = 'pu',
  CTEVT = 'ctevt',
  CUSTOM = 'custom',
}

export enum ProgramType {
  ANNUAL = 'annual',
  SEMESTER = 'semester',
}

@Entity("programs")
export class Program extends TenantBaseEntity {
  @ManyToOne(() => Department, { nullable: true })
  department: Department;

  @Column()
  name: string;  // e.g., "BBS", "BCA", "BSc CSIT"

  @Column({ nullable: true })
  nameNp: string;

  @Column({ unique: true })
  code: string;  // e.g., "BBS", "BCA"

  @Column({ nullable: true })
  faculty: string;  // Science, Management, Humanities

  @Column({ nullable: true })
  affiliation: string;  // TU, PU, KU, NEB

  @Column({
    type: "enum",
    enum: GradingSystem,
    default: GradingSystem.TU_SEMESTER,
  })
  gradingSystem: GradingSystem;

  @Column({
    type: "enum",
    enum: ProgramType,
    default: ProgramType.SEMESTER,
  })
  programType: ProgramType;

  @Column()
  durationYears: number;

  @Column({ nullable: true })
  totalSemesters: number;

  @Column({ type: "decimal", precision: 5, scale: 1, nullable: true })
  totalCreditHours: number;

  @Column({ type: "jsonb", nullable: true })
  markWeightage: { internal: number; external: number };

  @Column({ nullable: true })
  description: string;

  @Column({ default: true })
  isActive: boolean;
}
