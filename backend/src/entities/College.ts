import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { Account } from "./Account";

@Entity("colleges")
export class College extends BaseEntity {
  @ManyToOne(() => Account, account => account.colleges, { nullable: true })
  @JoinColumn({ name: "accountId" })
  account: Account;

  @Column({ nullable: true })
  accountId: string;

  @Column()
  nameEn: string;

  @Column({ nullable: true })
  nameNp: string;

  @Column({ nullable: true })
  logoUrl: string;

  @Column({ type: "enum", enum: ["TU", "PU", "KU", "NEB", "CTEVT", "PBU"], nullable: true })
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
