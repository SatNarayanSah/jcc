import { Request, Response } from "express";
import { AcademicService } from "../services/AcademicService";
import { sendResponse, sendError } from "../utils/response";

const academicService = new AcademicService();

export const getAcademicYears = async (req: Request, res: Response) => {
  try {
    const years = await academicService.getAcademicYears();
    return sendResponse(res, 200, true, "Academic years fetched", years);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createAcademicYear = async (req: Request, res: Response) => {
  try {
    const year = await academicService.createAcademicYear(req.body);
    return sendResponse(res, 201, true, "Academic year created", year);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const setCurrentAcademicYear = async (req: Request, res: Response) => {
  try {
    await academicService.setCurrentAcademicYear(req.params.id as string);
    return sendResponse(res, 200, true, "Current academic year set successfully");
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getPrograms = async (req: Request, res: Response) => {
  try {
    const programs = await academicService.getPrograms(req.query);
    return sendResponse(res, 200, true, "Programs fetched", programs);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createProgram = async (req: Request, res: Response) => {
  try {
    const program = await academicService.createProgram(req.body);
    return sendResponse(res, 201, true, "Program created", program);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getCourses = async (req: Request, res: Response) => {
  try {
    const courses = await academicService.getCourses(req.query.programId as string);
    return sendResponse(res, 200, true, "Courses fetched", courses);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createCourse = async (req: Request, res: Response) => {
  try {
    const course = await academicService.createCourse(req.body);
    return sendResponse(res, 201, true, "Course created", course);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getClasses = async (req: Request, res: Response) => {
  try {
    const classes = await academicService.getClasses(req.query);
    return sendResponse(res, 200, true, "Classes fetched", classes);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createClass = async (req: Request, res: Response) => {
  try {
    const classObj = await academicService.createClass(req.body);
    return sendResponse(res, 201, true, "Class created", classObj);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getDepartments = async (req: Request, res: Response) => {
  try {
    const departments = await academicService.getDepartments();
    return sendResponse(res, 200, true, "Departments fetched", departments);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createDepartment = async (req: Request, res: Response) => {
  try {
    const department = await academicService.createDepartment(req.body);
    return sendResponse(res, 201, true, "Department created", department);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};
