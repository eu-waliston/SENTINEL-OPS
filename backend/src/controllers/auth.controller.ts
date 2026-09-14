import { Request, Response } from "express";
import {
  loginUser,
  registerUser,
  refreshAccessToken
} from "../services/auth.service.js";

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


export async function register(
  req: Request,
  res: Response
): Promise<void> {
  const user = await registerUser(req.body);

  created(res, user)
}

export async function login(
  req: Request,
  res: Response
): Promise<void> {
  const { email, password } = req.body;

  const result = await loginUser(email, password);

  ok(res,result)
}

export async function refresh(req: Request, res: Response): Promise<void> {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    badRequest(res)
    return;
  }

  const result = await refreshAccessToken(refreshToken);

  ok(res, result)
}