import { Request, Response } from "express";
import { UserService } from "../services/UserService";
import { sendResponse, sendError } from "../utils/response";
import { UserRole } from "../entities/User";

const userService = new UserService();

export const getUsers = async (req: Request, res: Response) => {
  const { page, limit, role, isActive, search } = req.query;
  try {
    const result = await userService.getAllUsers({
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
      role: role as UserRole,
      isActive: isActive === "true" ? true : isActive === "false" ? false : undefined,
      search: search as string,
    });
    return sendResponse(res, 200, true, "Users fetched", result.users, {
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: result.totalPages,
    });
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const user = await userService.createUser(req.body);
    return sendResponse(res, 201, true, "User created successfully", user);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const user = await userService.getUserById(req.params.id as string);
    return sendResponse(res, 200, true, "User fetched", user);
  } catch (error: any) {
    return sendError(res, 404, "NOT_FOUND", error.message);
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const user = await userService.updateUser(req.params.id as string, req.body);
    return sendResponse(res, 200, true, "User updated successfully", user);
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    await userService.deactivateUser(req.params.id as string);
    return sendResponse(res, 200, true, "User deactivated successfully");
  } catch (error: any) {
    return sendError(res, 404, "NOT_FOUND", error.message);
  }
};

export const resetPassword = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { newPassword } = req.body;
  try {
    await userService.resetPassword(id as string, newPassword);
    return sendResponse(res, 200, true, "Password reset successfully");
  } catch (error: any) {
    return sendError(res, 400, "BAD_REQUEST", error.message);
  }
};

export const bulkImportUsers = async (req: Request, res: Response) => {
  return sendResponse(res, 200, true, "Bulk import processed", {
    imported: 0,
    failed: 0,
    errors: []
  });
};
