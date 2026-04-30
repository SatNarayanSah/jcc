import { AppDataSource } from "../config/database";
import { Inquiry, InquiryStatus } from "../entities/Inquiry";
import { Application, ApplicationStatus } from "../entities/Application";
import { Student, StudentStatus, AdmissionStatus } from "../entities/Student";
import { User, UserRole } from "../entities/User";
import { Class } from "../entities/Class";
import { Repository, QueryRunner } from "typeorm";

export class AdmissionService {
  private inquiryRepo: Repository<Inquiry>;
  private applicationRepo: Repository<Application>;

  constructor() {
    this.inquiryRepo = AppDataSource.getRepository(Inquiry);
    this.applicationRepo = AppDataSource.getRepository(Application);
  }

  // Inquiries
  async getInquiries(filters: any) {
    const { status, programId, search, page = 1, limit = 20 } = filters;
    const queryBuilder = this.inquiryRepo.createQueryBuilder("inquiry")
      .leftJoinAndSelect("inquiry.desiredProgram", "program");

    if (status) queryBuilder.andWhere("inquiry.status = :status", { status });
    if (programId) queryBuilder.andWhere("inquiry.desiredProgramId = :programId", { programId });
    if (search) {
      queryBuilder.andWhere("(inquiry.name ILIKE :search OR inquiry.phone ILIKE :search)", { search: `%${search}%` });
    }

    const [inquiries, total] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy("inquiry.createdAt", "DESC")
      .getManyAndCount();

    return { inquiries, total, page, limit };
  }

  async createInquiry(data: Partial<Inquiry>) {
    const inquiry = this.inquiryRepo.create(data);
    return await this.inquiryRepo.save(inquiry);
  }

  async updateInquiryStatus(id: string, status: InquiryStatus, remarks?: string, followUpDateBS?: string) {
    const inquiry = await this.inquiryRepo.findOne({ where: { id } });
    if (!inquiry) throw new Error("Inquiry not found");

    inquiry.status = status;
    if (remarks) inquiry.remarks = remarks;
    if (followUpDateBS) inquiry.followUpDateBS = followUpDateBS;
    return await this.inquiryRepo.save(inquiry);
  }

  // Applications
  async getApplications(filters: any) {
    const { status, programId, search, page = 1, limit = 20 } = filters;
    const queryBuilder = this.applicationRepo.createQueryBuilder("app")
      .leftJoinAndSelect("app.program", "program")
      .leftJoinAndSelect("app.academicYear", "year");

    if (status) queryBuilder.andWhere("app.status = :status", { status });
    if (programId) queryBuilder.andWhere("app.programId = :programId", { programId });
    if (search) {
      queryBuilder.andWhere("(app.fullNameEn ILIKE :search OR app.applicationId ILIKE :search)", { search: `%${search}%` });
    }

    const [applications, total] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy("app.createdAt", "DESC")
      .getManyAndCount();

    return { applications, total, page, limit };
  }

  async createApplication(data: Partial<Application>) {
    const count = await this.applicationRepo.count();
    const applicationId = `APP-${new Date().getFullYear()}-${(count + 1).toString().padStart(5, "0")}`;
    const application = this.applicationRepo.create({ ...data, applicationId });
    return await this.applicationRepo.save(application);
  }

  async generateMeritList(programId: string, totalSeats: number) {
    const applications = await this.applicationRepo.find({
      where: { program: { id: programId }, status: ApplicationStatus.VERIFIED },
      order: { meritScore: "DESC" }
    });

    const meritList = applications.slice(0, totalSeats).map((app, index) => {
      app.meritRank = index + 1;
      app.status = ApplicationStatus.SHORTLISTED;
      return app;
    });

    return await this.applicationRepo.save(meritList);
  }

  async admitStudent(applicationId: string, classId: string, scholarshipData: any) {
    const queryRunner = AppDataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const application = await queryRunner.manager.findOne(Application, {
        where: { id: applicationId },
        relations: ["program", "academicYear"],
      });

      if (!application) throw new Error("Application not found");
      if (application.status === ApplicationStatus.ADMITTED) throw new Error("Student already admitted");

      // 1. Create User
      const user = queryRunner.manager.create(User, {
        email: application.email,
        username: application.applicationId,
        password: application.phone, // Default password
        role: UserRole.STUDENT,
        mobile: application.phone,
      });
      const savedUser = await queryRunner.manager.save(user);

      // 2. Create Student
      const student = queryRunner.manager.create(Student, {
        user: savedUser,
        fullNameEn: application.fullNameEn,
        fullNameNp: application.fullNameNp,
        admissionNumber: application.applicationId,
        rollNumber: `ROLL-${application.applicationId.split('-').pop()}`,
        dobAD: application.dobAD,
        dobBS: application.dobBS,
        gender: application.gender as any,
        program: application.program,
        currentClass: { id: classId } as Class,
        status: StudentStatus.ACTIVE,
        admissionStatus: AdmissionStatus.ENROLLED,
        admissionFormData: application, // Store raw application data
        fatherName: application.fatherName,
        motherName: application.motherName,
        guardianPhone: application.guardianPhone,
        scholarshipType: scholarshipData.scholarshipType,
        scholarshipAmount: scholarshipData.scholarshipAmount,
      });
      const savedStudent = await queryRunner.manager.save(student);

      // 3. Update Application Status
      application.status = ApplicationStatus.ADMITTED;
      await queryRunner.manager.save(application);

      await queryRunner.commitTransaction();
      return savedStudent;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
