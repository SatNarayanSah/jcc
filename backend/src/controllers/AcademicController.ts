import { Request, Response } from "express";
import { AppDataSource } from "../config/database";
import { AcademicYear } from "../entities/AcademicYear";
import { Semester } from "../entities/Semester";
import { sendResponse, sendError } from "../utils/response";

const academicYearRepo = AppDataSource.getRepository(AcademicYear);
const semesterRepo = AppDataSource.getRepository(Semester);

export const getAcademicYears = async (req: Request, res: Response) => {
  try {
    const years = await academicYearRepo.find({ order: { startDateBS: "DESC" } });
    return sendResponse(res, 200, true, "Academic years fetched", years);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createAcademicYear = async (req: Request, res: Response) => {
  try {
    const year = academicYearRepo.create(req.body);
    await academicYearRepo.save(year);
    return sendResponse(res, 201, true, "Academic year created", year);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const setCurrentAcademicYear = async (req: Request, res: Response) => {
  try {
    await academicYearRepo.update({}, { isCurrent: false });
    await academicYearRepo.update(req.params.id as string, { isCurrent: true });
    return sendResponse(res, 200, true, "Current academic year set successfully");
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getSemesters = async (req: Request, res: Response) => {
  const { academicYearId } = req.query;
  try {
    const semesters = await semesterRepo.find({
      where: academicYearId ? { academicYear: { id: academicYearId as string } } : {},
      relations: ["academicYear"],
    });
    return sendResponse(res, 200, true, "Semesters fetched", semesters);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createSemester = async (req: Request, res: Response) => {
  try {
    const semester = semesterRepo.create(req.body);
    await semesterRepo.save(semester);
    return sendResponse(res, 201, true, "Semester created", semester);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};
