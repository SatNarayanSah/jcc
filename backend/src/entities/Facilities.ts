import { Entity, Column } from 'typeorm';
import { BaseEntity } from './BaseEntity';

@Entity('rooms')
export class Room extends BaseEntity {
  @Column({ unique: true })
  roomNumber: string;

  @Column({ nullable: true })
  buildingName: string;

  @Column({ nullable: true })
  floor: string;

  @Column({ default: 60 })
  capacity: number;

  @Column({ type: 'enum', enum: ['classroom', 'lab', 'office', 'other'], default: 'classroom' })
  type: string;

  @Column({ default: true })
  isActive: boolean;
}

@Entity('vehicles')
export class Vehicle extends BaseEntity {
  @Column()
  vehicleNumber: string;

  @Column({ nullable: true })
  model: string;

  @Column()
  capacity: number;

  @Column({ nullable: true })
  driverName: string;

  @Column({ nullable: true })
  driverPhone: string;

  @Column({ default: true })
  isActive: boolean;
}

@Entity('assets')
export class Asset extends BaseEntity {
  @Column()
  name: string;

  @Column({ unique: true })
  assetCode: string;

  @Column({ nullable: true })
  category: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  purchasePrice: number;

  @Column({ nullable: true })
  purchaseDateBS: string;

  @Column({ nullable: true })
  location: string;

  @Column({ type: 'enum', enum: ['good', 'damaged', 'under_repair', 'disposed'], default: 'good' })
  condition: string;

  @Column({ default: true })
  isActive: boolean;
}
