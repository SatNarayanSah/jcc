import { AppDataSource } from "../config/database";
import { FeeStructure } from "../entities/FeeStructure";
import { Payment } from "../entities/Payment";
import { Repository } from "typeorm";

export class FinanceService {
  private feeStructureRepo: Repository<FeeStructure>;
  private paymentRepo: Repository<Payment>;

  constructor() {
    this.feeStructureRepo = AppDataSource.getRepository(FeeStructure);
    this.paymentRepo = AppDataSource.getRepository(Payment);
  }

  async getFeeStructures(filters: any) {
    const limit = filters?.limit ? parseInt(filters.limit as string) : undefined;
    const skip = filters?.skip ? parseInt(filters.skip as string) : undefined;

    const where = { ...filters };
    delete where.limit;
    delete where.skip;

    return await this.feeStructureRepo.find({ 
      where: Object.keys(where).length > 0 ? where : undefined, 
      relations: ["program"],
      take: limit,
      skip: skip
    });
  }

  async createFeeStructure(data: Partial<FeeStructure>) {
    const fee = this.feeStructureRepo.create(data);
    return await this.feeStructureRepo.save(fee);
  }

  async collectPayment(paymentData: any) {
    const payment = this.paymentRepo.create(paymentData);
    return await this.paymentRepo.save(payment);
  }

  async getPayments(filters: any) {
    const limit = filters?.limit ? parseInt(filters.limit as string) : undefined;
    const skip = filters?.skip ? parseInt(filters.skip as string) : undefined;

    const where = { ...filters };
    delete where.limit;
    delete where.skip;

    return await this.paymentRepo.find({
      where: Object.keys(where).length > 0 ? where : undefined,
      relations: ["student"],
      order: { paymentDateAD: "DESC" },
      take: limit,
      skip: skip
    });
  }

  async getPaymentById(id: string) {
    return await this.paymentRepo.findOne({
      where: { id },
      relations: ["student"],
    });
  }

  async getStudentDue(studentId: string) {
    // This is a simplified logic. In a real system, you'd compare total fee structures against total payments.
    const payments = await this.getPayments({ student: { id: studentId } });
    const paidAmount = payments.reduce((sum, p) => sum + Number(p.paidAmount), 0);
    
    // Total fees for the student (should be based on program/year)
    // For now, returning a mock value or based on a simple query
    const totalFees = 100000; // Mock total fees
    return {
      totalFees,
      paidAmount,
      dueAmount: totalFees - paidAmount
    };
  }
}
