import mongoose, {
    Document,
    Schema
} from "mongoose";

export type VehicleStatus =
    | "REGULAR"
    | "PENDENTE"
    | "RESTRITO"
    | "LOCALIZADO"
    | "INATIVO";

export type VehicleCategory =
    | "PARTICULAR"
    | "OFICIAL"
    | "COMERCIAL"
    | "SERVICO";

export type VehicleType =
    | "CARRO"
    | "MOTO"
    | "CAMINHAO"
    | "ONIBUS"
    | "UTILITARIO"
    | "OUTRO";

export interface IVehicle extends Document {
    plate: string;
    renavam: string;
    brand: string;
    vehicleModel: string;
    year: number;
    color: string;
    category: VehicleCategory;
    type: VehicleType;
    status: VehicleStatus;
    ownerName: string;
    ownerDocumentNumber?: string;
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
}

const vehicleSchema =
    new Schema<IVehicle>(
        {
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
        },
        {
            timestamps: true
        }
    );

export const Vehicle =
    mongoose.model<IVehicle>(
        "Vehicle",
        vehicleSchema
    );