import { Entity, Column, ManyToOne } from 'typeorm';
import { TenantBaseEntity } from "./TenantBaseEntity";
import { Student } from './Student';

export enum PaymentMethod {
  CASH = 'cash',
  CHEQUE = 'cheque',
  ESEWA = 'esewa',
  KHALTI = 'khalti',
  CONNECTIPS = 'connectips',
  BANK_TRANSFER = 'bank_transfer',
}

export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

@Entity('payments')
export class Payment extends TenantBaseEntity {
  @ManyToOne(() => Student)
  student: Student;

  @Column({ unique: true })
  receiptNumber: string;  // e.g., "2081-82/001"

  @Column({ type: 'jsonb' })
  feeHeads: {
    feeStructureId: string;
    name: string;
    amount: number;
  }[];

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalAmount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  discountAmount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  paidAmount: number;

  @Column({ type: 'enum', enum: PaymentMethod })
  paymentMethod: PaymentMethod;

  @Column({ type: 'enum', enum: PaymentStatus, default: PaymentStatus.PENDING })
  status: PaymentStatus;

  @Column({ nullable: true })
  transactionId: string;  // eSewa/Khalti transaction ID

  @Column({ nullable: true })
  chequeNumber: string;

  @Column({ nullable: true })
  bankName: string;

  @Column()
  paymentDateBS: string;

  @Column({ type: 'date' })
  paymentDateAD: Date;

  @Column({ nullable: true })
  collectedBy: string;  // Staff ID who collected

  @Column({ nullable: true })
  remarks: string;

  @Column({ nullable: true })
  gatewayResponse: string;  // Raw gateway response (JSON)
}
