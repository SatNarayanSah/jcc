import { Request, Response } from "express";
import { AppDataSource } from "../config/database";
import { Department } from "../entities/Department";
import { Program } from "../entities/Program";
import { Course } from "../entities/Course";
import { sendResponse, sendError } from "../utils/response";

const departmentRepo = AppDataSource.getRepository(Department);
const programRepo = AppDataSource.getRepository(Program);
const courseRepo = AppDataSource.getRepository(Course);

// Departments
export const getDepartments = async (req: Request, res: Response) => {
  try {
    const departments = await departmentRepo.find();
    return sendResponse(res, 200, true, "Departments fetched", departments);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createDepartment = async (req: Request, res: Response) => {
  try {
    const department = departmentRepo.create(req.body);
    await departmentRepo.save(department);
    return sendResponse(res, 201, true, "Department created", department);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

// Programs
export const getPrograms = async (req: Request, res: Response) => {
  const { departmentId } = req.query;
  try {
    const programs = await programRepo.find({
      where: departmentId ? { department: { id: departmentId as string } } : {},
      relations: ["department"],
    });
    return sendResponse(res, 200, true, "Programs fetched", programs);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createProgram = async (req: Request, res: Response) => {
  try {
    const program = programRepo.create(req.body);
    await programRepo.save(program);
    return sendResponse(res, 201, true, "Program created", program);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

// Courses
export const getCourses = async (req: Request, res: Response) => {
  const { programId } = req.query;
  try {
    const courses = await courseRepo.find({
      where: programId ? { program: { id: programId as string } } : {},
      relations: ["program"],
    });
    return sendResponse(res, 200, true, "Courses fetched", courses);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createCourse = async (req: Request, res: Response) => {
  try {
    const course = courseRepo.create(req.body);
    await courseRepo.save(course);
    return sendResponse(res, 201, true, "Course created", course);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};
