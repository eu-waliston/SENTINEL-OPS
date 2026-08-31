import { Request, Response, NextFunction } from "express";

export function errorMiddleware(
    error: Error,
    _req: Request,
    res: Response,
    next: NextFunction
): void {
    console.log(error);

    res.status(500).json({
        success: false,
        message: "Erro interno do servidor."
    })
}