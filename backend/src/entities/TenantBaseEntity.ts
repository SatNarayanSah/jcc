import { Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { College } from "./College";

export abstract class TenantBaseEntity extends BaseEntity {
  @ManyToOne(() => College, { nullable: true })
  @JoinColumn({ name: "collegeId" })
  college: College;

  @Column({ nullable: true })
  collegeId: string;
}
