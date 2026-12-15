import mongoose, { Schema } from "mongoose";
const occurrenceSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 150,
    },
    type: {
        type: String,
        enum: [
            "ABORDAGEM",
            "ACIDENTE",
            "FURTO",
            "ROUBO",
            "DANO",
            "PERTURBACAO",
            "DESAPARECIMENTO",
            "OUTRA",
        ],
        required: true,
        index: true,
    },
    status: {
        type: String,
        enum: ["ABERTA", "EM_ANDAMENTO", "RESOLVIDA", "ARQUIVADA", "CANCELADA"],
        default: "ABERTA",
        index: true,
    },
    priority: {
        type: String,
        enum: ["BAIXA", "MEDIA", "ALTA", "CRITICA"],
        default: "MEDIA",
        index: true,
    },
    description: {
        type: String,
        required: true,
        trim: true,
        minlength: 5,
        maxlength: 2000,
    },
    dateTime: {
        type: Date,
        required: true,
        index: true,
    },
    location: {
        type: String,
        trim: true,
        maxlength: 200,
    },
    vehicle: {
        type: Schema.Types.ObjectId,
        ref: "Vehicle",
        index: true,
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
}, {
    timestamps: true,
});
export const Occurrence = mongoose.model("Occurrence", occurrenceSchema);
