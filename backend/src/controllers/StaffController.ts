import { Request, Response } from "express";
import { StaffService } from "../services/StaffService";
import { sendResponse, sendError } from "../utils/response";

const staffService = new StaffService();

export const getStaff = async (req: Request, res: Response) => {
  try {
    const staff = await staffService.getAllStaff(req.query);
    return sendResponse(res, 200, true, "Staff fetched", staff);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getStaffById = async (req: Request, res: Response) => {
  try {
    const staff = await staffService.getStaffById(req.params.id as string);
    return sendResponse(res, 200, true, "Staff fetched", staff);
  } catch (error: any) {
    return sendError(res, 404, "NOT_FOUND", error.message);
  }
};

export const createStaff = async (req: Request, res: Response) => {
  try {
    const { staffData, userData } = req.body;
    const staff = await staffService.createStaff(staffData, userData);
    return sendResponse(res, 201, true, "Staff created successfully", staff);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const updateStaff = async (req: Request, res: Response) => {
  try {
    const staff = await staffService.updateStaff(req.params.id as string, req.body);
    return sendResponse(res, 200, true, "Staff updated successfully", staff);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};
