import mongoose, { Document, Schema } from "mongoose";

export type UserRole =
    | "ADMIN"
    | "GESTOR"
    | "AGENTE"
    | "AUDITOR";

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role:UserRole;
    active: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const userSchema = new Schema<IUser>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 100
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            index: true
        },

        password: {
            type: String,
            required: true,
            minlength: 8,
            select: false
        },

        role: {
            type: String,
            enum: ["ADMIN", "GESTOR", "AGENTE", "AUDITOR"],
            default: "AGENTE",
            index: true
        },

        active: {
            type: Boolean,
            default: true,
            index: true
        }
    },
    {
        timestamps: true
    }
);

export const User = mongoose.model<IUser>("User", userSchema);