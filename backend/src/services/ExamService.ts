import { AppDataSource } from "../config/database";
import { Exam } from "../entities/Exam";
import { Mark } from "../entities/Mark";
import { Repository } from "typeorm";

export class ExamService {
  private examRepo: Repository<Exam>;
  private markRepo: Repository<Mark>;

  constructor() {
    this.examRepo = AppDataSource.getRepository(Exam);
    this.markRepo = AppDataSource.getRepository(Mark);
  }

  async getExams(filters: any) {
    const limit = filters?.limit ? parseInt(filters.limit as string) : undefined;
    const skip = filters?.skip ? parseInt(filters.skip as string) : undefined;

    const where = { ...filters };
    delete where.limit;
    delete where.skip;

    return await this.examRepo.find({ 
      where: Object.keys(where).length > 0 ? where : undefined,
      relations: ["program", "academicYear"],
      take: limit,
      skip: skip
    });
  }

  async createExam(data: Partial<Exam>) {
    const exam = this.examRepo.create(data);
    return await this.examRepo.save(exam);
  }

  async getMarks(filters: any) {
    return await this.markRepo.find({
      where: filters,
      relations: ["student", "exam", "course"],
    });
  }

  async enterMarks(marksData: any[]) {
    const marks = marksData.map(data => this.markRepo.create(data)).flat();
    return await this.markRepo.save(marks);
  }

  async getResults(studentId: string, examId?: string) {
    const query = this.markRepo.createQueryBuilder("mark")
      .leftJoinAndSelect("mark.student", "student")
      .leftJoinAndSelect("mark.exam", "exam")
      .leftJoinAndSelect("mark.course", "course")
      .where("student.id = :studentId", { studentId });

    if (examId) {
      query.andWhere("exam.id = :examId", { examId });
    }

    return await query.getMany();
  }

  async publishResult(examId: string) {
    await this.examRepo.update(examId, { resultsPublished: true });
    return await this.examRepo.findOne({ where: { id: examId } });
  }
}
