import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { TenantBaseEntity } from "./TenantBaseEntity";
import { User } from "./User";

@Entity("departments")
export class Department extends TenantBaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true, unique: true })
  code: string;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: "hodId" })
  headOfDepartment: User;

  @Column({ nullable: true })
  hodId: string;

  @Column({ default: true })
  isActive: boolean;
}
