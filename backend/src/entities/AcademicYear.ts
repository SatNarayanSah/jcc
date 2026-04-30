import { Entity, Column } from "typeorm";
import { BaseEntity } from "./BaseEntity";

@Entity("academic_years")
export class AcademicYear extends BaseEntity {
  @Column()
  nameBS: string; // e.g. "2081-2082"

  @Column()
  nameAD: string;

  @Column({ type: "date" })
  startDateBS: string;

  @Column({ type: "date" })
  endDateBS: string;

  @Column({ default: false })
  isCurrent: boolean;

  @Column({ type: "jsonb", nullable: true })
  holidays: object[];
}
