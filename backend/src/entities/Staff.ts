import { Entity, Column, OneToOne, JoinColumn } from 'typeorm';
import { TenantBaseEntity } from "./TenantBaseEntity";
import { User } from './User';

export enum EmploymentType {
  PERMANENT = 'permanent',
  TEMPORARY = 'temporary',
  PART_TIME = 'part_time',
  CONTRACT = 'contract',
}

export enum Designation {
  LECTURER = 'lecturer',
  ASSISTANT_PROFESSOR = 'assistant_professor',
  ASSOCIATE_PROFESSOR = 'associate_professor',
  PROFESSOR = 'professor',
  HOD = 'hod',
  PRINCIPAL = 'principal',
  LIBRARIAN = 'librarian',
  ACCOUNTANT = 'accountant',
  ADMIN_STAFF = 'admin_staff',
  WARDEN = 'warden',
}

@Entity('staff')
export class Staff extends TenantBaseEntity {
  @OneToOne(() => User)
  @JoinColumn()
  user: User;

  @Column()
  fullNameEn: string;

  @Column({ nullable: true })
  fullNameNp: string;

  @Column({ unique: true })
  staffId: string;

  @Column({ type: 'date' })
  dob: Date;

  @Column({ nullable: true })
  dobBS: string;

  @Column({ nullable: true })
  gender: string;

  @Column({ nullable: true })
  bloodGroup: string;

  @Column({ nullable: true })
  citizenshipNumber: string;

  @Column({ nullable: true })
  panNumber: string;   // Tax PAN

  @Column({ nullable: true })
  epfNumber: string;   // Employee Provident Fund

  @Column({ nullable: true })
  citNumber: string;   // Citizen Investment Trust

  @Column({ nullable: true })
  teachingLicenseNumber: string;

  @Column({ nullable: true })
  teachingLicenseExpiry: string;

  @Column({ nullable: true })
  department: string;

  @Column({ type: 'enum', enum: Designation })
  designation: Designation;

  @Column({ type: 'enum', enum: EmploymentType })
  employmentType: EmploymentType;

  @Column({ nullable: true })
  joinDate: string;  // BS date

  @Column({ nullable: true })
  contractEndDate: string;

  // Qualifications
  @Column({ type: 'jsonb', nullable: true })
  qualifications: {
    level: string;
    degree: string;
    university: string;
    passedYear: string;
    percentage: number;
  }[];

  // Bank details
  @Column({ nullable: true })
  bankName: string;

  @Column({ nullable: true })
  bankAccountNumber: string;

  @Column({ nullable: true })
  bankBranch: string;

  // Salary
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  basicSalary: number;

  @Column({ type: 'jsonb', nullable: true })
  allowances: {
    type: string;
    amount: number;
  }[];

  // Address
  @Column({ nullable: true })
  permanentAddress: string;

  @Column({ nullable: true })
  temporaryAddress: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  photo: string;

  @Column({ type: 'jsonb', nullable: true })
  documents: {
    type: string;
    filePath: string;
  }[];

  @Column({ default: true })
  isActive: boolean;
}
