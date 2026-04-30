import { Entity, Column } from "typeorm";
import { TenantBaseEntity } from "./TenantBaseEntity";

@Entity("academic_years")
export class AcademicYear extends TenantBaseEntity {
  @Column({ unique: true })
  yearBS: string;   // e.g., "2081-82"

  @Column({ unique: true })
  yearAD: string;   // e.g., "2024-25"

  @Column()
  startDateBS: string;

  @Column()
  endDateBS: string;

  @Column({ type: 'date' })
  startDateAD: Date;

  @Column({ type: 'date' })
  endDateAD: Date;

  @Column({ default: false })
  isCurrent: boolean;

  // Holidays (national & college)
  @Column({ type: 'jsonb', default: [] })
  holidays: {
    dateBS: string;
    dateAD: string;
    name: string;
    type: string;   // national, college, public
  }[];

  // Semesters or Terms
  @Column({ type: 'jsonb', nullable: true })
  terms: {
    termNumber: number;
    name: string;
    startDateBS: string;
    endDateBS: string;
    examStartDateBS: string;
    examEndDateBS: string;
  }[];

  @Column({ nullable: true })
  notes: string;
}
