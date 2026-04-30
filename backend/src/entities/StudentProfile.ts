import { Entity, Column, OneToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { Enrollment } from "./Enrollment";
import { User } from "./User";

@Entity("student_profiles")
export class StudentProfile extends BaseEntity {
  @OneToOne(() => Enrollment)
  @JoinColumn()
  enrollment: Enrollment;

  @OneToOne(() => User)
  @JoinColumn()
  user: User;

  @Column({ nullable: true })
  photoUrl: string;

  @Column({ nullable: true })
  fatherName: string;

  @Column({ nullable: true })
  motherName: string;

  @Column({ nullable: true })
  guardianName: string;

  @Column({ nullable: true })
  guardianPhone: string;

  @Column({ nullable: true })
  guardianRelation: string;

  @Column({ nullable: true })
  permanentAddress: string;

  @Column({ nullable: true })
  temporaryAddress: string;

  @Column({ nullable: true })
  district: string;

  @Column({ nullable: true })
  province: string;

  @Column({ nullable: true })
  nationality: string;

  @Column({ type: "jsonb", nullable: true })
  previousAcademicRecords: object[];

  @Column({ type: "jsonb", nullable: true })
  uploadedDocuments: object;
}
