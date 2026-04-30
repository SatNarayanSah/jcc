import { AppDataSource } from "../config/database";
import { Attendance, AttendanceStatus } from "../entities/Attendance";
import { Student } from "../entities/Student";
import { Repository } from "typeorm";

export class AttendanceService {
  private attendanceRepo: Repository<Attendance>;

  constructor() {
    this.attendanceRepo = AppDataSource.getRepository(Attendance);
  }

  async getAttendance(filters: { classId?: string; dateBS?: string; studentId?: string }) {
    const { classId, dateBS, studentId } = filters;
    const queryBuilder = this.attendanceRepo.createQueryBuilder("attendance")
      .leftJoinAndSelect("attendance.student", "student")
      .leftJoinAndSelect("attendance.class", "class")
      .leftJoinAndSelect("attendance.course", "course");

    if (classId) queryBuilder.andWhere("class.id = :classId", { classId });
    if (dateBS) queryBuilder.andWhere("attendance.dateBS = :dateBS", { dateBS });
    if (studentId) queryBuilder.andWhere("student.id = :studentId", { studentId });

    return await queryBuilder.getMany();
  }

  async markAttendance(classId: string, dateBS: string, dateAD: Date, markedById: string, attendanceData: any[]) {
    const records = attendanceData.map((data: any) => {
      return this.attendanceRepo.create({
        student: { id: data.studentId } as Student,
        class: { id: classId },
        dateBS,
        dateAD,
        status: data.status,
        reason: data.reason,
        markedBy: { id: markedById } as any
      });
    });

    return await this.attendanceRepo.save(records);
  }

  async getAttendanceReport(studentId: string, startDateBS: string, endDateBS: string) {
    const attendance = await this.attendanceRepo.createQueryBuilder("attendance")
      .where("attendance.studentId = :studentId", { studentId })
      .andWhere("attendance.dateBS BETWEEN :start AND :end", { start: startDateBS, end: endDateBS })
      .getMany();
    
    const summary = {
      present: attendance.filter(a => a.status === AttendanceStatus.PRESENT).length,
      absent: attendance.filter(a => a.status === AttendanceStatus.ABSENT).length,
      late: attendance.filter(a => a.status === AttendanceStatus.LATE).length,
      leave: attendance.filter(a => a.status === AttendanceStatus.LEAVE).length,
      total: attendance.length
    };

    return { summary, details: attendance };
  }
}
