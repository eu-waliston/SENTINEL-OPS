import mongoose, { Schema } from "mongoose";
const vehicleSchema = new Schema({
    plate: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        trim: true,
        minlength: 7,
        maxlength: 8,
        index: true
    },
    renavam: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        index: true
    },
    brand: {
        type: String,
        required: true,
        trim: true,
        maxlength: 50
    },
    vehicleModel: {
        type: String,
        required: true,
        trim: true,
        maxlength: 80
    },
    year: {
        type: Number,
        required: true,
        min: 1900,
        max: 2100
    },
    color: {
        type: String,
        required: true,
        trim: true,
        maxlength: 30
    },
    category: {
        type: String,
        enum: [
            "PARTICULAR",
            "OFICIAL",
            "COMERCIAL",
            "SERVICO"
        ],
        default: "PARTICULAR",
        index: true
    },
    type: {
        type: String,
        enum: [
            "CARRO",
            "MOTO",
            "CAMINHAO",
            "ONIBUS",
            "UTILITARIO",
            "OUTRO"
        ],
        default: "CARRO",
        index: true
    },
    status: {
        type: String,
        enum: [
            "REGULAR",
            "PENDENTE",
            "RESTRITO",
            "LOCALIZADO",
            "INATIVO"
        ],
        default: "REGULAR",
        index: true
    },
    ownerName: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    },
    ownerDocumentNumber: {
        type: String,
        trim: true
    },
    notes: {
        type: String,
        trim: true,
        maxlength: 500
    }
}, {
    timestamps: true
});
export const Vehicle = mongoose.model("Vehicle", vehicleSchema);
