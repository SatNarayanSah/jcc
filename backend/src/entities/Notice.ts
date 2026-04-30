import { Entity, Column } from 'typeorm';
import { TenantBaseEntity } from "./TenantBaseEntity";

export enum NoticeCategory {
  ACADEMIC = 'academic',
  EXAM = 'exam',
  FEE = 'fee',
  EVENT = 'event',
  HOLIDAY = 'holiday',
  GENERAL = 'general',
  URGENT = 'urgent',
}

export enum NoticePriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  URGENT = 'urgent',
}

@Entity('notices')
export class Notice extends TenantBaseEntity {
  @Column()
  title: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ type: 'enum', enum: NoticeCategory })
  category: NoticeCategory;

  @Column({ type: 'enum', enum: NoticePriority, default: NoticePriority.NORMAL })
  priority: NoticePriority;

  // Target audience
  @Column({ type: 'jsonb', nullable: true })
  targetRoles: string[];  // ['student', 'parent', 'teacher']

  @Column({ type: 'jsonb', nullable: true })
  targetPrograms: string[];  // Program IDs

  @Column({ type: 'jsonb', nullable: true })
  targetClasses: string[];   // Class IDs

  @Column({ nullable: true })
  attachmentPath: string;

  @Column()
  publishDateBS: string;

  @Column({ nullable: true })
  expiryDateBS: string;

  @Column({ default: false })
  sendSMS: boolean;

  @Column({ default: false })
  sendEmail: boolean;

  @Column({ default: false })
  sendPushNotification: boolean;

  @Column({ nullable: true })
  postedBy: string;

  @Column({ default: true })
  isActive: boolean;
}
