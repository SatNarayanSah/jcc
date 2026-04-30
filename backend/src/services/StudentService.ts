import { AppDataSource } from "../config/database";
import { Student } from "../entities/Student";
import { User, UserRole } from "../entities/User";
import { Repository } from "typeorm";

export class StudentService {
  private studentRepo: Repository<Student>;
  private userRepo: Repository<User>;

  constructor() {
    this.studentRepo = AppDataSource.getRepository(Student);
    this.userRepo = AppDataSource.getRepository(User);
  }

  async getAllStudents(filters: any) {
    const { page = 1, limit = 20, programId, classId, status, search } = filters;
    const queryBuilder = this.studentRepo.createQueryBuilder("student")
      .leftJoinAndSelect("student.user", "user")
      .leftJoinAndSelect("student.program", "program")
      .leftJoinAndSelect("student.currentClass", "class");

    if (programId) queryBuilder.andWhere("program.id = :programId", { programId });
    if (classId) queryBuilder.andWhere("class.id = :classId", { classId });
    if (status) queryBuilder.andWhere("student.status = :status", { status });
    if (search) {
      queryBuilder.andWhere(
        "(student.fullNameEn ILIKE :search OR student.rollNumber ILIKE :search OR student.collegeRegistrationNumber ILIKE :search)",
        { search: `%${search}%` }
      );
    }

    const [students, total] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy("student.createdAt", "DESC")
      .getManyAndCount();

    return {
      students,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getStudentById(id: string) {
    const student = await this.studentRepo.findOne({
      where: { id },
      relations: ["user", "program", "currentClass"],
    });
    if (!student) throw new Error("Student not found");
    return student;
  }

  async createStudent(studentData: any, userData: any) {
    // Create user first
    const user = this.userRepo.create({
      ...userData,
      role: UserRole.STUDENT,
    });
    const savedUser = await this.userRepo.save(user);

    // Create student
    const student = this.studentRepo.create({
      ...studentData,
      user: savedUser,
    });
    return await this.studentRepo.save(student);
  }

  async updateStudent(id: string, data: any) {
    const student = await this.getStudentById(id);
    this.studentRepo.merge(student, data);
    return await this.studentRepo.save(student);
  }

  async getStudentIdCard(id: string) {
    return { url: "/placeholder-id-card.pdf" };
  }

  async getStudentResults(id: string) {
    return { results: [] };
  }

  async getStudentAttendance(id: string) {
    return { summary: {} };
  }

  async promoteStudent(id: string, data: any) {
    return { success: true };
  }
}
