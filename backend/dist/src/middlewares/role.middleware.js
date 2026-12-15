import { unauthorized, forbidden } from "../utils/http.response.js";
export function requireRole(...allowedRoles) {
    return (req, res, next) => {
        if (!req.user) {
            unauthorized(res);
            return;
        }
        if (!allowedRoles.includes(req.user.role)) {
            forbidden(res);
            return;
        }
        next();
    };
}
