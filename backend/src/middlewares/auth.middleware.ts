import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { AuthUser } from "../types/auth.types.js";

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  try {
    const authorization = req.headers.authorization;

    if (!authorization) {
      res.status(401).json({
        success: false,
        message: "Token de autenticação não informado."
      });

      return;
    }

    const [type, token] = authorization.split(" ");

    if (type !== "Bearer" || !token) {
      res.status(401).json({
        success: false,
        message: "Formato de autenticação inválido."
      });

      return;
    }

    const secret = process.env.JWT_ACCESS_SECRET;

    if (!secret) {
      res.status(500).json({
        success: false,
        message: "JWT_ACCESS_SECRET não configurado."
      });

      return;
    }

    const decoded = jwt.verify(token, secret) as AuthUser;

    req.user = {
      userId: decoded.userId,
      role: decoded.role
    };

    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Token inválido ou expirado."
    });
  }
}