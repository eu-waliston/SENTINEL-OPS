import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { AuthUser } from "../types/auth.types.js";

import {
  // 2xx
  ok,
  created,
  noContent,

  // 4xx
  badRequest,
  unauthorized,
  forbidden,
  notFound,
  methodNotAllowed,
  conflict,
  unprocessableEntity,
  tooManyRequests,

  // 5xx
  serverError,
  notImplemented,
  badGateway,
  serviceUnavailable,
  gatewayTimeout
} from "../utils/http.response.js";

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  try {
    const authorization = req.headers.authorization;

    if (!authorization) {
      unauthorized(res);

      return;
    }

    const [type, token] = authorization.split(" ");

    if (type !== "Bearer" || !token) {
      unauthorized(res);

      return;
    }

    const secret = process.env.JWT_ACCESS_SECRET;

    if (!secret) {
      serverError(res)

      return;
    }

    const decoded = jwt.verify(token, secret) as AuthUser;

    req.user = {
      userId: decoded.userId,
      role: decoded.role
    };

    next();
  } catch (error) {
    unauthorized(res);
  }
}