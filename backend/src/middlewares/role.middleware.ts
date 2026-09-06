import { NextFunction, Request, Response } from "express";
import { UserRole } from "../models/user.model.js";

export function requireRole(...allowedRoles: UserRole[]) {
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: "Usuário não autenticado."
      });

      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: "Usuário não possui permissão para esta ação."
      });

      return;
    }

    next();
  };
}