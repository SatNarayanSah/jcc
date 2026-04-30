import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/auth";
import { sendError } from "../utils/response";

export interface AuthRequest extends Request {
  user?: any;
}

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  let token = "";

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  } else if (req.cookies && req.cookies.accessToken) {
    token = req.cookies.accessToken;
  }

  if (!token) {
    return sendError(res, 401, "UNAUTHORIZED", "No token provided");
  }

  const decoded = verifyAccessToken(token);

  if (!decoded) {
    return sendError(res, 401, "UNAUTHORIZED", "Invalid or expired token");
  }

  req.user = decoded;
  next();
};
