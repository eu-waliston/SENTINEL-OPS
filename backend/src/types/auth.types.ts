import { UserRole } from "../models/user.model.js";

export interface AuthUser {
    userId: string;
    role: UserRole;
}

export interface AuthenticatedRequest {
    user: AuthUser;
}