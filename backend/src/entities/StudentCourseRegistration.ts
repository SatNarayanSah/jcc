import { Entity, Column, ManyToOne } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { User } from "./User";
import { Course } from "./Course";
import { Semester } from "./Semester";

@Entity("student_course_registrations")
export class StudentCourseRegistration extends BaseEntity {
  @ManyToOne(() => User)
  student: User;

  @ManyToOne(() => Course)
  course: Course;

  @ManyToOne(() => Semester)
  semester: Semester;

  @Column({ nullable: true })
  grade: string;

  @Column({ type: "decimal", precision: 5, scale: 2, nullable: true })
  marks: number;

  @Column({
    type: "enum",
    enum: ["registered", "dropped", "completed", "failed"],
    default: "registered",
  })
  status: string;
}
