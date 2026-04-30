import { Request, Response } from "express";
import { AppDataSource } from "../config/database";
import { Inquiry } from "../entities/Inquiry";
import { Application } from "../entities/Application";
import { Enrollment } from "../entities/Enrollment";
import { User, UserRole } from "../entities/User";
import { StudentProfile } from "../entities/StudentProfile";
import { Section } from "../entities/Section";
import { sendResponse, sendError } from "../utils/response";
import bcrypt from "bcryptjs";

const inquiryRepo = AppDataSource.getRepository(Inquiry);
const applicationRepo = AppDataSource.getRepository(Application);
const enrollmentRepo = AppDataSource.getRepository(Enrollment);
const userRepo = AppDataSource.getRepository(User);
const studentProfileRepo = AppDataSource.getRepository(StudentProfile);

// Inquiries
export const getInquiries = async (req: Request, res: Response) => {
  try {
    const inquiries = await inquiryRepo.find({ order: { createdAt: "DESC" } });
    return sendResponse(res, 200, true, "Inquiries fetched", inquiries);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createInquiry = async (req: Request, res: Response) => {
  try {
    const inquiry = inquiryRepo.create(req.body);
    await inquiryRepo.save(inquiry);
    return sendResponse(res, 201, true, "Inquiry submitted successfully", inquiry);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

// Applications
export const getApplications = async (req: Request, res: Response) => {
  try {
    const applications = await applicationRepo.find({ relations: ["program", "academicYear"] });
    return sendResponse(res, 200, true, "Applications fetched", applications);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createApplication = async (req: Request, res: Response) => {
  try {
    const count = await applicationRepo.count();
    const applicationNo = `APP-${new Date().getFullYear()}-${(count + 1).toString().padStart(4, "0")}`;
    
    const application = applicationRepo.create({ ...req.body, applicationNo });
    await applicationRepo.save(application);
    
    return sendResponse(res, 201, true, "Application submitted", application);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

// Enrollment Logic
export const enrollStudent = async (req: Request, res: Response) => {
  const { applicationId, sectionId, rollNumber, collegeRegNo } = req.body;

  const queryRunner = AppDataSource.createQueryRunner();
  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    const application = await queryRunner.manager.findOne(Application, {
      where: { id: applicationId },
      relations: ["program", "academicYear"],
    });

    if (!application) {
      throw new Error("Application not found");
    }

    // 1. Create User
    const user = new User();
    user.email = application.email || `${application.phoneNumber}@jcc.edu.np`;
    user.username = application.phoneNumber;
    user.passwordHash = await bcrypt.hash(application.phoneNumber, 10); // Default password as phone
    user.role = UserRole.STUDENT;
    user.phoneNumber = application.phoneNumber;
    await queryRunner.manager.save(user);

    // 2. Create Enrollment
    const enrollment = new Enrollment();
    enrollment.application = application;
    enrollment.student = user;
    enrollment.program = application.program;
    enrollment.academicYear = application.academicYear;
    enrollment.rollNumber = rollNumber;
    enrollment.collegeRegNo = collegeRegNo;
    enrollment.currentYear = 1;
    enrollment.section = { id: sectionId } as Section;
    await queryRunner.manager.save(enrollment);

    // 3. Create Student Profile
    const profile = new StudentProfile();
    profile.user = user;
    profile.enrollment = enrollment;
    await queryRunner.manager.save(profile);

    // 4. Update Application Status
    application.status = "admitted";
    await queryRunner.manager.save(application);

    await queryRunner.commitTransaction();
    return sendResponse(res, 201, true, "Student enrolled successfully", enrollment);
  } catch (error: any) {
    await queryRunner.rollbackTransaction();
    return sendError(res, 500, "SERVER_ERROR", error.message);
  } finally {
    await queryRunner.release();
  }
};
