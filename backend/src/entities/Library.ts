import { Entity, Column, ManyToOne } from 'typeorm';
import { TenantBaseEntity } from "./TenantBaseEntity";
import { Staff } from './Staff';

@Entity('books')
export class Book extends TenantBaseEntity {
  @Column()
  title: string;

  @Column()
  author: string;

  @Column({ nullable: true })
  publisher: string;

  @Column({ nullable: true, unique: true })
  isbn: string;

  @Column({ nullable: true })
  edition: string;

  @Column({ nullable: true })
  publishedYear: string;

  @Column({ nullable: true })
  category: string;  // Dewey category

  @Column({ nullable: true })
  language: string;  // Nepali, English

  @Column({ default: 1 })
  totalCopies: number;

  @Column({ default: 1 })
  availableCopies: number;

  @Column({ nullable: true })
  shelfLocation: string;

  @Column({ unique: true })
  accessionNumber: string;

  @Column({ nullable: true })
  coverImage: string;

  @Column({ nullable: true })
  qrCode: string;

  @Column({ nullable: true })
  barcode: string;

  @Column({ default: true })
  isActive: boolean;
}

export enum BookIssueStatus {
  ISSUED = 'issued',
  RETURNED = 'returned',
  OVERDUE = 'overdue',
  LOST = 'lost',
}

@Entity('book_issues')
export class BookIssue extends TenantBaseEntity {
  @ManyToOne(() => Book)
  book: Book;

  @Column()
  borrowerId: string;  // Student or Staff ID

  @Column()
  borrowerType: string;  // 'student' | 'staff'

  @ManyToOne(() => Staff, { nullable: true })
  issuedBy: Staff;

  @Column()
  issueDateBS: string;

  @Column({ type: 'date' })
  issueDateAD: Date;

  @Column()
  dueDateBS: string;

  @Column({ type: 'date' })
  dueDateAD: Date;

  @Column({ nullable: true })
  returnDateBS: string;

  @Column({ nullable: true, type: 'date' })
  returnDateAD: Date;

  @Column({ type: 'enum', enum: BookIssueStatus, default: BookIssueStatus.ISSUED })
  status: BookIssueStatus;

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 })
  fineAmount: number;

  @Column({ default: false })
  finePaid: boolean;

  @Column({ nullable: true })
  remarks: string;
}
