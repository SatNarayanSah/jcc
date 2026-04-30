import { AppDataSource } from "../config/database";
import { AcademicYear } from "../entities/AcademicYear";
import { Program } from "../entities/Program";
import { Course } from "../entities/Course";
import { Class } from "../entities/Class";
import { Repository } from "typeorm";

export class AcademicService {
  private academicYearRepo: Repository<AcademicYear>;
  private programRepo: Repository<Program>;
  private courseRepo: Repository<Course>;
  private classRepo: Repository<Class>;

  constructor() {
    this.academicYearRepo = AppDataSource.getRepository(AcademicYear);
    this.programRepo = AppDataSource.getRepository(Program);
    this.courseRepo = AppDataSource.getRepository(Course);
    this.classRepo = AppDataSource.getRepository(Class);
  }

  // Academic Years
  async getAcademicYears() {
    return await this.academicYearRepo.find({ order: { yearBS: "DESC" } });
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
    return await this.programRepo.find({ where: filters, relations: ["department"] });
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
