import { Entity, Column, ManyToOne } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { User } from "./User";

@Entity("inquiries")
export class Inquiry extends BaseEntity {
  @Column()
  fullName: string;

  @Column({ nullable: true })
  dobBS: string;

  @Column({ nullable: true })
  dobAD: Date;

  @Column({ type: "enum", enum: ["male", "female", "other"] })
  gender: string;

  @Column({ nullable: true })
  previousSchool: string;

  @Column({ nullable: true, type: "float" })
  seeGpa: number;

  @Column({ nullable: true, type: "float" })
  plusTwoGpa: number;

  @Column()
  desiredProgram: string;

  @Column()
  phoneNumber: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  heardFrom: string;

  @Column({
    type: "enum",
    enum: ["new", "contacted", "visited", "applied", "admitted", "rejected"],
    default: "new",
  })
  status: string;

  @Column({ nullable: true })
  notes: string;

  @ManyToOne(() => User, { nullable: true })
  handledBy: User;
}
