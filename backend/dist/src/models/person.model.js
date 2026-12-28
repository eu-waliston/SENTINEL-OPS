import mongoose, { Schema } from "mongoose";
const personSchema = new Schema({
    referenceCode: {
        type: String,
        required: true,
        unique: true,
        immutable: true,
        index: true,
    },
    fullName: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 150,
        index: true,
    },
    alias: {
        type: String,
        trim: true,
        maxlength: 100,
    },
    notes: {
        type: String,
        trim: true,
        maxlength: 1000,
    },
    status: {
        type: String,
        enum: ["ATIVO", "INATIVO", "ARQUIVADO"],
        default: "ATIVO",
        index: true,
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
        immutable: true,
    },
}, {
    timestamps: true,
});
personSchema.index({
    fullName: 1,
    status: 1,
});
export const Person = mongoose.model("Person", personSchema);
