import { Request, Response, NextFunction } from "express";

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

export function errorMiddleware(
    error: Error,
    _req: Request,
    res: Response,
    next: NextFunction
): void {
    console.log(error);
    serverError(res)
}