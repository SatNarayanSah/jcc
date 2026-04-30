import { Entity, Column, ManyToOne } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { Program } from "./Program";
import { AcademicYear } from "./AcademicYear";

@Entity("applications")
export class Application extends BaseEntity {
  @Column({ unique: true })
  applicationNo: string;

  @ManyToOne(() => Program)
  program: Program;

  @ManyToOne(() => AcademicYear)
  academicYear: AcademicYear;

  @Column()
  fullNameEn: string;

  @Column({ nullable: true })
  fullNameNp: string;

  @Column({ type: "date" })
  dobAD: string;

  @Column({ nullable: true })
  dobBS: string;

  @Column({ type: "enum", enum: ["male", "female", "other"] })
  gender: string;

  @Column()
  phoneNumber: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  citizenshipNo: string;

  @Column({ nullable: true, type: "float" })
  seeGpa: number;

  @Column({ nullable: true, type: "float" })
  plusTwoGpa: number;

  @Column({ type: "jsonb", nullable: true })
  documents: object;

  @Column({
    type: "enum",
    enum: [
      "pending",
      "under-review",
      "merit-listed",
      "entrance-scheduled",
      "offer-sent",
      "admitted",
      "rejected",
    ],
    default: "pending",
  })
  status: string;

  @Column({ nullable: true })
  rejectionReason: string;

  @Column({ nullable: true, type: "float" })
  entranceMarks: number;

  @Column({ nullable: true })
  meritRank: number;

  @Column({ nullable: true })
  applicationFeeReceiptNo: string;

  @Column({ default: false })
  applicationFeePaid: boolean;
}
