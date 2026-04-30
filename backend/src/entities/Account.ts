import { Entity, Column, OneToMany } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { College } from "./College";

@Entity("accounts")
export class Account extends BaseEntity {
  @Column()
  name: string; // e.g., "Main Organization Account"

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ type: "enum", enum: ["active", "suspended", "cancelled"], default: "active" })
  status: string;

  @Column({ nullable: true })
  subscriptionPlan: string;

  @OneToMany(() => College, college => college.account)
  colleges: College[];
}
