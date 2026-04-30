import { Entity, Column } from "typeorm";
import { BaseEntity } from "./BaseEntity";

@Entity("departments")
export class Department extends BaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  code: string;

  @Column({ nullable: true })
  hodId: string; // User ID of HOD

  @Column({ default: true })
  isActive: boolean;
}
