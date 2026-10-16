import { AppDataSource } from "../config/database";
import { Student, StudentStatus } from "../entities/Student";
import { Staff } from "../entities/Staff";
import { Attendance } from "../entities/Attendance";
import { Payment } from "../entities/Payment";
import { Repository } from "typeorm";

export class ReportService {
  async getDashboardStats() {
    const studentRepo = AppDataSource.getRepository(Student);
    const staffRepo = AppDataSource.getRepository(Staff);
    const attendanceRepo = AppDataSource.getRepository(Attendance);
    const paymentRepo = AppDataSource.getRepository(Payment);

    const totalStudents = await studentRepo.count();
    const totalStaff = await staffRepo.count();
    
    // Today's attendance
    const today = new Date().toISOString().split('T')[0];
    const presentToday = await attendanceRepo.count({ where: { dateAD: today as any, status: 'P' as any } });

    // Total revenue this month
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    const payments = await paymentRepo.createQueryBuilder("payment")
      .where("payment.paymentDateAD >= :start", { start: startOfMonth })
      .getMany();
    
    const totalRevenue = payments.reduce((sum, p) => sum + Number(p.paidAmount), 0);
    const todayRevenue = payments
      .filter(p => p.paymentDateAD.toString().startsWith(today))
      .reduce((sum, p) => sum + Number(p.paidAmount), 0);

    // Status based student counts
    const activeStudents = await studentRepo.count({ where: { status: StudentStatus.ACTIVE } });
    const inactiveStudents = await studentRepo.count({ where: { status: StudentStatus.INACTIVE } });

    // Last 7 days revenue trend
    const weeklyRevenue = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayTotal = payments
        .filter(p => p.paymentDateAD.toString().startsWith(dateStr))
        .reduce((sum, p) => sum + Number(p.paidAmount), 0);
      
      weeklyRevenue.push(dayTotal);
    }

    return {
      totalStudents,
      activeStudents,
      inactiveStudents,
      totalStaff,
      presentToday,
      totalRevenue,
      todayRevenue,
      weeklyRevenue
    };
  }
}
