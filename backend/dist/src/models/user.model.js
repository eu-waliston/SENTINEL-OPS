import mongoose, { Schema } from "mongoose";
const userSchema = new Schema({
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
}, {
    timestamps: true
});
export const User = mongoose.model("User", userSchema);
