import { Request, Response } from "express";
import { AppDataSource } from "../config/database";
import { StudentProfile } from "../entities/StudentProfile";
import { Enrollment } from "../entities/Enrollment";
import { sendResponse, sendError } from "../utils/response";

const studentProfileRepo = AppDataSource.getRepository(StudentProfile);
const enrollmentRepo = AppDataSource.getRepository(Enrollment);

export const getStudents = async (req: Request, res: Response) => {
  const { page = 1, limit = 20, programId, year, sectionId, search } = req.query;

  try {
    const queryBuilder = enrollmentRepo.createQueryBuilder("enrollment")
      .leftJoinAndSelect("enrollment.student", "student")
      .leftJoinAndSelect("enrollment.program", "program")
      .leftJoinAndSelect("enrollment.section", "section");

    if (programId) queryBuilder.andWhere("program.id = :programId", { programId });
    if (year) queryBuilder.andWhere("enrollment.currentYear = :year", { year });
    if (sectionId) queryBuilder.andWhere("section.id = :sectionId", { sectionId });
    if (search) {
      queryBuilder.andWhere("(student.username ILIKE :search OR student.email ILIKE :search)", { search: `%${search}%` });
    }

    const [enrollments, total] = await queryBuilder
      .skip((Number(page) - 1) * Number(limit))
      .take(Number(limit))
      .getManyAndCount();

    return sendResponse(res, 200, true, "Students fetched", enrollments, {
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / Number(limit)),
    });
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getStudentProfile = async (req: Request, res: Response) => {
  try {
    const profile = await studentProfileRepo.findOne({
      where: { id: req.params.id as string },
      relations: ["user", "enrollment", "enrollment.program", "enrollment.section"],
    });
    if (!profile) {
      return sendError(res, 404, "NOT_FOUND", "Student profile not found");
    }
    return sendResponse(res, 200, true, "Student profile fetched", profile);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const updateStudentProfile = async (req: Request, res: Response) => {
  try {
    const profile = await studentProfileRepo.findOne({ where: { id: req.params.id as string } });
    if (!profile) {
      return sendError(res, 404, "NOT_FOUND", "Student profile not found");
    }

    studentProfileRepo.merge(profile, req.body);
    await studentProfileRepo.save(profile);

    return sendResponse(res, 200, true, "Profile updated successfully", profile);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};
