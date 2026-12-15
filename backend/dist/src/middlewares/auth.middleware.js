import jwt from "jsonwebtoken";
import { unauthorized, 
// 5xx
serverError } from "../utils/http.response.js";
export function authMiddleware(req, res, next) {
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
            serverError(res);
            return;
        }
        const decoded = jwt.verify(token, secret);
        req.user = {
            userId: decoded.userId,
            role: decoded.role
        };
        next();
    }
    catch (error) {
        unauthorized(res);
    }
}
