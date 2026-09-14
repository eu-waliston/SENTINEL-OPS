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

import { Request, Response } from "express";

export function notFoundMiddleware(
    req: Request,
    res: Response
): void {
    forbidden(res);
}