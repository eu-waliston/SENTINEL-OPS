import { Request, Response } from "express";
import {
  loginUser,
  registerUser,
  refreshAccessToken
} from "../services/auth.service.js";

export async function register(
  req: Request,
  res: Response
): Promise<void> {
  const user = await registerUser(req.body);

  res.status(201).json({
    success: true,
    message: "Usuário criado com sucesso.",
    data: user
  });
}

export async function login(
  req: Request,
  res: Response
): Promise<void> {
  const { email, password } = req.body;

  const result = await loginUser(email, password);

  res.status(200).json({
    success: true,
    message: "Login realizado com sucesso.",
    data: result
  });
}

export async function refresh(req: Request, res: Response): Promise<void> {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    res.status(400).json({
      success: false,
      message: "Refresh token não informado!"
    });
    return;
  }

  const result = await refreshAccessToken(refreshToken);

  res.status(200).json({
    success: true,
    message: "Access token renovado com sucesso.",
    data: result
  });
}