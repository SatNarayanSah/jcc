import { Response, NextFunction } from "express";
import { AuthRequest } from "./authMiddleware";
import { sendError } from "../utils/response";

export const authorize = (roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return sendError(res, 401, "UNAUTHORIZED", "User not authenticated");
    }

    if (!roles.includes(req.user.role)) {
      return sendError(
        res,
        403,
        "FORBIDDEN",
        "You do not have permission to access this resource"
      );
    }

    next();
  };
};
