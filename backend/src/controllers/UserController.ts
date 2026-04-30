import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { AppDataSource } from "../config/database";
import { User } from "../entities/User";
import { sendResponse, sendError } from "../utils/response";

const userRepository = AppDataSource.getRepository(User);

export const getUsers = async (req: Request, res: Response) => {
  const { page = 1, limit = 20, role, isActive, search } = req.query;

  try {
    const queryBuilder = userRepository.createQueryBuilder("user");

    if (role) queryBuilder.andWhere("user.role = :role", { role });
    if (isActive) queryBuilder.andWhere("user.isActive = :isActive", { isActive: isActive === "true" });
    if (search) {
      queryBuilder.andWhere(
        "(user.username ILIKE :search OR user.email ILIKE :search OR user.phoneNumber ILIKE :search)",
        { search: `%${search}%` }
      );
    }

    const [users, total] = await queryBuilder
      .skip((Number(page) - 1) * Number(limit))
      .take(Number(limit))
      .getManyAndCount();

    return sendResponse(res, 200, true, "Users fetched", users, {
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / Number(limit)),
    });
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const createUser = async (req: Request, res: Response) => {
  const { email, username, password, role, phoneNumber } = req.body;

  try {
    const existingUser = await userRepository.findOne({
      where: [{ email }, { username }],
    });

    if (existingUser) {
      return sendError(res, 400, "BAD_REQUEST", "Email or username already exists");
    }

    const user = new User();
    user.email = email;
    user.username = username;
    user.passwordHash = await bcrypt.hash(password, 10);
    user.role = role;
    user.phoneNumber = phoneNumber;

    await userRepository.save(user);

    return sendResponse(res, 201, true, "User created successfully", user);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const user = await userRepository.findOne({ where: { id: req.params.id as string } });
    if (!user) {
      return sendError(res, 404, "NOT_FOUND", "User not found");
    }
    return sendResponse(res, 200, true, "User fetched", user);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const user = await userRepository.findOne({ where: { id: req.params.id as string } });
    if (!user) {
      return sendError(res, 404, "NOT_FOUND", "User not found");
    }

    userRepository.merge(user, req.body);
    await userRepository.save(user);

    return sendResponse(res, 200, true, "User updated successfully", user);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const user = await userRepository.findOne({ where: { id: req.params.id as string } });
    if (!user) {
      return sendError(res, 404, "NOT_FOUND", "User not found");
    }
    await userRepository.remove(user);
    return sendResponse(res, 200, true, "User deleted successfully");
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};

export const toggleUserStatus = async (req: Request, res: Response) => {
  try {
    const user = await userRepository.findOne({ where: { id: req.params.id as string } });
    if (!user) {
      return sendError(res, 404, "NOT_FOUND", "User not found");
    }
    user.isActive = !user.isActive;
    await userRepository.save(user);
    return sendResponse(res, 200, true, `User ${user.isActive ? "activated" : "deactivated"} successfully`, user);
  } catch (error: any) {
    return sendError(res, 500, "SERVER_ERROR", error.message);
  }
};
