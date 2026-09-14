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


import { NextFunction, Request, Response } from "express";
import { UserRole } from "../models/user.model.js";

export function requireRole(...allowedRoles: UserRole[]) {
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ): void => {
    if (!req.user) {

      unauthorized(res);
      return
    }

    if (!allowedRoles.includes(req.user.role)) {

      forbidden(res)
      return;
    }

    next();
  };
}