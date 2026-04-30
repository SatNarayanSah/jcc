import { Entity, Column, ManyToOne } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { Program } from "./Program";

@Entity("courses")
export class Course extends BaseEntity {
  @ManyToOne(() => Program)
  program: Program;

  @Column()
  name: string;

  @Column()
  code: string;

  @Column()
  yearOrSemester: number;

  @Column({ default: 3 })
  creditHours: number;

  @Column({ nullable: true })
  theoryHours: number;

  @Column({ nullable: true })
  practicalHours: number;

  @Column({ default: 100 })
  fullMarks: number;

  @Column({ default: 40 })
  passMarks: number;

  @Column({ nullable: true })
  internalWeightage: number;

  @Column({ nullable: true })
  externalWeightage: number;

  @Column({ nullable: true })
  syllabusUrl: string;

  @Column({ type: "enum", enum: ["compulsory", "elective"] })
  courseType: string;

  @Column({ default: true })
  isActive: boolean;
}
