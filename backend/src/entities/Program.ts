import { Entity, Column, ManyToOne } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { Department } from "./Department";

@Entity("programs")
export class Program extends BaseEntity {
  @ManyToOne(() => Department)
  department: Department;

  @Column()
  name: string; // e.g. "BCA", "BBS"

  @Column()
  code: string;

  @Column({ type: "enum", enum: ["semester", "annual"] })
  systemType: string;

  @Column({ type: "enum", enum: ["TU", "PU", "KU", "NEB", "CTEVT", "PBU", "custom"] })
  gradingSystem: string;

  @Column()
  durationYears: number;

  @Column({ nullable: true })
  totalSemesters: number;

  @Column({ nullable: true })
  totalCreditHours: number;

  @Column({ default: true })
  isActive: boolean;
}
