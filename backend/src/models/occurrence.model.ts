import mongoose, { Document, Schema } from "mongoose";

export type OccurrenceStatus =
  | "ABERTA"
  | "EM_ANDAMENTO"
  | "RESOLVIDA"
  | "ARQUIVADA"
  | "CANCELADA";

export type OccurrencePriority = "BAIXA" | "MEDIA" | "ALTA" | "CRITICA";

export type OccurrenceType =
  | "ABORDAGEM"
  | "ACIDENTE"
  | "FURTO"
  | "ROUBO"
  | "DANO"
  | "PERTURBACAO"
  | "DESAPARECIMENTO"
  | "OUTRA";

export interface IOccurrence extends Document {
  title: string;

  type: OccurrenceType;

  status: OccurrenceStatus;

  priority: OccurrencePriority;

  description: string;

  dateTime: Date;

  location?: string;

  vehicle?: mongoose.Types.ObjectId;

  createdBy: mongoose.Types.ObjectId;

  createdAt: Date;
  updatedAt: Date;
}

const occurrenceSchema = new Schema<IOccurrence>(
  {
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
  },
  {
    timestamps: true,
  },
);

export const Occurrence = mongoose.model<IOccurrence>(
  "Occurrence",
  occurrenceSchema,
);
