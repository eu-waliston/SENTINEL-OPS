import bcrypt from "bcryptjs";
import { User } from "../models/user.model.js";
export async function getUsers(filters) {
    const query = {};
    if (filters?.search) {
        query.$or = [
            {
                name: {
                    $regex: filters.search,
                    $options: "i"
                }
            },
            {
                email: {
                    $regex: filters.search,
                    $options: "i"
                }
            }
        ];
    }
    if (filters?.role) {
        query.role = filters.role;
    }
    if (filters?.active !== undefined) {
        query.active = filters.active;
    }
    return User.find(query)
        .select("-password")
        .sort({ createdAt: -1 });
}
export async function getUserById(userId) {
    const user = await User.findById(userId)
        .select("-password");
    if (!user) {
        throw new Error("Usuário não encontrado.");
    }
    return user;
}
export async function createUser(data) {
    const { name, email, password, role } = data;
    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({
        email: normalizedEmail
    });
    if (existingUser) {
        throw new Error("Já existe um usuário com este e-mail.");
    }
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({
        name,
        email: normalizedEmail,
        password: hashedPassword,
        role: role || "AGENTE",
        active: true
    });
    return {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        active: user.active,
        createdAt: user.createdAt
    };
}
export async function updateUser(userId, data) {
    const user = await User.findById(userId);
    if (!user) {
        throw new Error("Usuário não encontrado.");
    }
    if (data.email) {
        const normalizedEmail = data.email.toLowerCase().trim();
        const emailExists = await User.findOne({
            email: normalizedEmail,
            _id: { $ne: userId }
        });
        if (emailExists) {
            throw new Error("Este e-mail já está sendo utilizado.");
        }
        user.email = normalizedEmail;
    }
    if (data.name !== undefined) {
        user.name = data.name;
    }
    if (data.role !== undefined) {
        user.role = data.role;
    }
    await user.save();
    return {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        active: user.active,
        updatedAt: user.updatedAt
    };
}
export async function updateUserStatus(userId, active) {
    const user = await User.findById(userId);
    if (!user) {
        throw new Error("Usuário não encontrado.");
    }
    user.active = active;
    await user.save();
    return {
        id: user._id,
        active: user.active
    };
}
export async function deleteUser(userId, requestingUserId) {
    if (requestingUserId &&
        userId === requestingUserId) {
        throw new Error("Você não pode excluir o próprio usuário.");
    }
    const user = await User.findById(userId);
    if (!user) {
        throw new Error("Usuário não encontrado.");
    }
    await User.findByIdAndDelete(userId);
    return {
        id: userId
    };
}
export async function getUsersByRole(role) {
    return User.find({ role })
        .select("-password")
        .sort({ name: 1 });
}
