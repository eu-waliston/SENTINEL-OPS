import bcrypt from "bcryptjs";
import { User } from "../models/user.model.js";
import { generateAccessToken, generateRefreshToken } from "../utils/jwt.js";
import jwt from "jsonwebtoken";
export async function registerUser(data) {
    const { name, email, password, role } = data;
    const existingUser = await User.findOne({
        email: email.toLowerCase()
    });
    if (existingUser) {
        throw new Error("Usuário já cadastrado.");
    }
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: "AGENTE"
    });
    return {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
    };
}
export async function loginUser(email, password) {
    const user = await User.findOne({
        email: email.toLowerCase()
    }).select("+password");
    if (!user) {
        throw new Error("Credenciais inválidas.");
    }
    if (!user.active) {
        throw new Error("Usuário desativado.");
    }
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
        throw new Error("Credenciais inválidas.");
    }
    const payload = {
        userId: user._id.toString(),
        role: user.role
    };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);
    return {
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        },
        accessToken,
        refreshToken
    };
}
export async function refreshAccessToken(refreshToken) {
    const secret = process.env.JWT_REFRESH_SECRET;
    if (!secret) {
        throw new Error("JWT_REFRESH_SECRET não configurado!");
    }
    try {
        const decoded = jwt.verify(refreshToken, secret);
        const user = await User.findById(decoded.userId);
        if (!user) {
            throw new Error("Usuário não encontrado!");
        }
        if (!user.active) {
            throw new Error("Usuário desativado!");
        }
        const payload = {
            userId: user._id.toString(),
            role: user.role
        };
        const accessToken = generateAccessToken(payload);
        return {
            accessToken
        };
    }
    catch {
        throw new Error("Refresh token inválido ou expirado.");
    }
}
