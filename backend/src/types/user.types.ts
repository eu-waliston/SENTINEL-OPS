import { UserRole } from "../models/user.model.js";

export interface CreateUserData {
    name: string
    email: string;
    password: string;
    role?: UserRole;
}

export interface UpdateUserData {
    name: string
    email: string
    role?: UserRole
}

export interface ChangePasswordData {
    currentPassword: string
    newPassword: string
}
