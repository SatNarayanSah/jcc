import { AppDataSource } from "../config/database";
import { AcademicYear } from "../entities/AcademicYear";
import { Program } from "../entities/Program";
import { Course } from "../entities/Course";
import { Class } from "../entities/Class";
import { Department } from "../entities/Department";
import { Repository } from "typeorm";

export class AcademicService {
  private academicYearRepo: Repository<AcademicYear>;
  private programRepo: Repository<Program>;
  private courseRepo: Repository<Course>;
  private classRepo: Repository<Class>;
  private departmentRepo: Repository<Department>;

  constructor() {
    this.academicYearRepo = AppDataSource.getRepository(AcademicYear);
    this.programRepo = AppDataSource.getRepository(Program);
    this.courseRepo = AppDataSource.getRepository(Course);
    this.classRepo = AppDataSource.getRepository(Class);
    this.departmentRepo = AppDataSource.getRepository(Department);
  }

  // Departments
  async getDepartments() {
    return await this.departmentRepo.find({ order: { name: "ASC" } });
  }

  async createDepartment(data: Partial<Department>) {
    const dept = this.departmentRepo.create(data);
    return await this.departmentRepo.save(dept);
  }

  // Academic Years
  async getAcademicYears(filters: any = {}) {
    const limit = filters?.limit ? parseInt(filters.limit as string) : undefined;
    const skip = filters?.skip ? parseInt(filters.skip as string) : undefined;

    const where = { ...filters };
    delete where.limit;
    delete where.skip;

    return await this.academicYearRepo.find({ 
      where: Object.keys(where).length > 0 ? where : undefined,
      order: { yearBS: "DESC" },
      take: limit,
      skip: skip
    });
  }

  async createAcademicYear(data: Partial<AcademicYear>) {
    const year = this.academicYearRepo.create(data);
    return await this.academicYearRepo.save(year);
  }

  async setCurrentAcademicYear(id: string) {
    await this.academicYearRepo.update({}, { isCurrent: false });
    await this.academicYearRepo.update(id, { isCurrent: true });
  }

  // Programs
  async getPrograms(filters: any = {}) {
    const limit = filters?.limit ? parseInt(filters.limit as string) : undefined;
    const skip = filters?.skip ? parseInt(filters.skip as string) : undefined;

    const where = { ...filters };
    delete where.limit;
    delete where.skip;

    return await this.programRepo.find({ 
      where: Object.keys(where).length > 0 ? where : undefined, 
      relations: ["department"],
      take: limit,
      skip: skip
    });
  }

  async createProgram(data: Partial<Program>) {
    const program = this.programRepo.create(data);
    return await this.programRepo.save(program);
  }

  // Courses
  async getCourses(programId?: string) {
    return await this.courseRepo.find({
      where: programId ? { program: { id: programId } } : {},
      relations: ["program"],
    });
  }

  async createCourse(data: Partial<Course>) {
    const course = this.courseRepo.create(data);
    return await this.courseRepo.save(course);
  }

  // Classes
  async getClasses(filters: { programId?: string; academicYearId?: string }) {
    const { programId, academicYearId } = filters;
    return await this.classRepo.find({
      where: {
        ...(programId && { program: { id: programId } }),
        ...(academicYearId && { academicYear: { id: academicYearId } }),
      },
      relations: ["program", "academicYear", "classTeacher"],
    });
  }

  async createClass(data: Partial<Class>) {
    const classObj = this.classRepo.create(data);
    return await this.classRepo.save(classObj);
  }
}
