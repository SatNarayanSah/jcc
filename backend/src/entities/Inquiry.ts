import { Entity, Column, ManyToOne } from 'typeorm';
import { TenantBaseEntity } from "./TenantBaseEntity";
import { Program } from './Program';
import { User } from './User';

export enum InquiryStatus {
  NEW = 'new',
  CONTACTED = 'contacted',
  VISITED = 'visited',
  APPLIED = 'applied',
  ADMITTED = 'admitted',
  REJECTED = 'rejected',
}

@Entity('inquiries')
export class Inquiry extends TenantBaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  dob: string;

  @Column({ type: 'enum', enum: ['male', 'female', 'other'], nullable: true })
  gender: string;

  @Column()
  phone: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  previousSchool: string;

  @Column({ nullable: true })
  previousBoard: string;

  @Column({ type: 'decimal', precision: 4, scale: 2, nullable: true })
  previousGPA: number;

  @ManyToOne(() => Program, { nullable: true })
  desiredProgram: Program;

  @Column({ nullable: true })
  source: string;  // website, walk_in, social_media, phone

  @Column({
    type: 'enum',
    enum: InquiryStatus,
    default: InquiryStatus.NEW,
  })
  status: InquiryStatus;

  @Column({ nullable: true })
  inquiryDateBS: string;

  @Column({ nullable: true })
  followUpDateBS: string;

  @Column({ nullable: true })
  remarks: string;

  @ManyToOne(() => User, { nullable: true })
  handledBy: User;
}
