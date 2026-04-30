import { Entity, Column } from "typeorm";
import { BaseEntity } from "./BaseEntity";

@Entity("college_settings")
export class CollegeSettings extends BaseEntity {
  @Column()
  nameEn: string;

  @Column()
  nameNp: string;

  @Column({ nullable: true })
  logoUrl: string;

  @Column({ type: "enum", enum: ["TU", "PU", "KU", "NEB", "CTEVT", "PBU"] })
  affiliation: string;

  @Column({ nullable: true })
  registrationNumber: string;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  province: string;

  @Column({ nullable: true })
  district: string;

  @Column({ nullable: true })
  municipality: string;

  @Column({ nullable: true })
  wardNo: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  website: string;

  @Column({ nullable: true })
  principalName: string;

  @Column({ type: "jsonb", nullable: true })
  workingDays: string[];

  @Column({ type: "jsonb", nullable: true })
  shifts: object;
}
