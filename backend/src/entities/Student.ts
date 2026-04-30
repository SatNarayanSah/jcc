import {
  Entity, Column, OneToOne, JoinColumn, ManyToOne
} from "typeorm";
import { TenantBaseEntity } from "./TenantBaseEntity";
import { User } from "./User";
import { Program } from "./Program";
import { Class } from "./Class";

export enum StudentStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  GRADUATED = 'graduated',
  TRANSFERRED = 'transferred',
  EXPELLED = 'expelled',
  SUSPENDED = 'suspended',
}

export enum AdmissionStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  ENROLLED = 'enrolled',
}

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
}

@Entity("students")
export class Student extends TenantBaseEntity {
  @OneToOne(() => User)
  @JoinColumn()
  user: User;

  // Personal Information
  @Column()
  fullNameEn: string;

  @Column({ nullable: true })
  fullNameNp: string;

  @Column({ unique: true, nullable: true })
  admissionNumber: string;

  @Column({ unique: true, nullable: true })
  rollNumber: string;

  @Column({ unique: true, nullable: true })
  collegeRegistrationNumber: string;  // CRN

  @Column({ type: 'date', nullable: true })
  dobAD: Date;

  @Column({ nullable: true })
  dobBS: string;  // Bikram Sambat date string (e.g., "2058-04-12")

  @Column({ type: 'enum', enum: Gender, nullable: true })
  gender: Gender;

  @Column({ nullable: true })
  bloodGroup: string;

  @Column({ nullable: true })
  citizenshipNumber: string;

  @Column({ nullable: true })
  nationalId: string;

  @Column({ nullable: true })
  photo: string;

  // Address
  @Column({ nullable: true })
  province: string;

  @Column({ nullable: true })
  district: string;

  @Column({ nullable: true })
  municipality: string;

  @Column({ nullable: true })
  ward: string;

  @Column({ nullable: true })
  permanentAddress: string;

  @Column({ nullable: true })
  temporaryAddress: string;

  // Academic
  @ManyToOne(() => Program, { nullable: true })
  program: Program;

  @ManyToOne(() => Class, { nullable: true })
  currentClass: Class;

  @Column({ nullable: true })
  currentYear: number;

  @Column({ nullable: true })
  currentSemester: number;

  @Column({ nullable: true })
  batch: string;  // e.g., "2081"

  @Column({ nullable: true })
  admissionDate: string;  // BS date

  @Column({ type: 'enum', enum: AdmissionStatus, default: AdmissionStatus.PENDING })
  admissionStatus: AdmissionStatus;

  @Column({ type: 'jsonb', nullable: true })
  admissionFormData: any;

  @Column({ type: 'enum', enum: StudentStatus, default: StudentStatus.ACTIVE })
  status: StudentStatus;

  // Guardian
  @Column({ nullable: true })
  fatherName: string;

  @Column({ nullable: true })
  motherName: string;

  @Column({ nullable: true })
  guardianName: string;

  @Column({ nullable: true })
  guardianRelation: string;

  @Column({ nullable: true })
  guardianPhone: string;

  @Column({ nullable: true })
  guardianEmail: string;

  @Column({ nullable: true })
  guardianOccupation: string;

  // Emergency Contact
  @Column({ nullable: true })
  emergencyContact: string;

  @Column({ nullable: true })
  emergencyPhone: string;

  // Medical
  @Column({ nullable: true })
  medicalConditions: string;

  // Previous Education
  @Column({ type: 'jsonb', nullable: true })
  previousEducation: {
    level: string;
    school: string;
    board: string;
    gpa: number;
    passingYear: string;
    symbols: string;
  }[];

  // Scholarship
  @Column({ nullable: true })
  scholarshipType: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  scholarshipAmount: number;

  // Documents (file paths)
  @Column({ type: 'jsonb', nullable: true })
  documents: {
    type: string;
    fileName: string;
    filePath: string;
    uploadedAt: Date;
  }[];

  // QR Code
  @Column({ nullable: true })
  qrCode: string;

  @Column({ nullable: true })
  idCardIssuedDate: string;

  @Column({ nullable: true })
  idCardValidUntil: string;
}
