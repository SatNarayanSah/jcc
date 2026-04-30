import { Entity, Column, ManyToOne } from 'typeorm';
import { TenantBaseEntity } from "./TenantBaseEntity";
import { Program } from './Program';
import { AcademicYear } from './AcademicYear';

export enum ApplicationStatus {
  SUBMITTED = 'submitted',
  VERIFIED = 'verified',
  SHORTLISTED = 'shortlisted',
  ADMITTED = 'admitted',
  REJECTED = 'rejected',
}

@Entity('applications')
export class Application extends TenantBaseEntity {
  @Column({ unique: true })
  applicationId: string;

  @ManyToOne(() => Program)
  program: Program;

  @ManyToOne(() => AcademicYear, { nullable: true })
  academicYear: AcademicYear;

  @Column()
  fullNameEn: string;

  @Column({ nullable: true })
  fullNameNp: string;

  @Column({ type: 'date' })
  dobAD: Date;

  @Column({ nullable: true })
  dobBS: string;

  @Column({ type: 'enum', enum: ['male', 'female', 'other'] })
  gender: string;

  @Column()
  phone: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  citizenshipNumber: string;

  @Column({ nullable: true })
  fatherName: string;

  @Column({ nullable: true })
  motherName: string;

  @Column({ nullable: true })
  guardianPhone: string;

  @Column({ type: 'jsonb', nullable: true })
  previousEducation: {
    level: string;
    school: string;
    board: string;
    gpa: number;
    passingYear: string;
  }[];

  @Column({ type: 'jsonb', nullable: true })
  documents: {
    type: string;
    fileName: string;
    filePath: string;
    uploadedAt: Date;
  }[];

  @Column({
    type: 'enum',
    enum: ApplicationStatus,
    default: ApplicationStatus.SUBMITTED,
  })
  status: ApplicationStatus;

  @Column({ nullable: true })
  meritRank: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  meritScore: number;

  @Column({ default: false })
  paymentRequired: boolean;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  applicationFee: number;

  @Column({ default: false })
  isPaid: boolean;

  @Column({ nullable: true })
  rejectionReason: string;
}
