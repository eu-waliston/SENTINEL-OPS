import mongoose, {
  Document,
  Schema
} from "mongoose";

import type {
  OccurrenceType
} from "./occurrence.model.js";

export type BoStatus =
  | "RASCUNHO"
  | "REGISTRADO"
  | "EM_ANALISE"
  | "CONCLUIDO"
  | "CANCELADO";

export interface IBoStatusHistoryEntry {
  status: BoStatus;
  changedBy: mongoose.Types.ObjectId;
  changedAt: Date;
  note?: string;
}

export interface IBo extends Document {
  protocolNumber: string;

  occurrence: mongoose.Types.ObjectId;

  title: string;
  nature: OccurrenceType;
  description: string;

  eventDateTime: Date;
  eventLocation: string;

  reporterName: string;

  status: BoStatus;
  statusHistory: IBoStatusHistoryEntry[];

  createdBy: mongoose.Types.ObjectId;
  registeredAt?: Date;

  reviewedBy?: mongoose.Types.ObjectId;
  reviewedAt?: Date;
  reviewNotes?: string;

  createdAt: Date;
  updatedAt: Date;
}

const statusHistorySchema =
  new Schema<IBoStatusHistoryEntry>(
    {
      status: {
        type: String,
        enum: [
          "RASCUNHO",
          "REGISTRADO",
          "EM_ANALISE",
          "CONCLUIDO",
          "CANCELADO"
        ],
        required: true
      },

      changedBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
      },

      changedAt: {
        type: Date,
        default: Date.now
      },

      note: {
        type: String,
        trim: true,
        maxlength: 1000
      }
    },
    {
      _id: false
    }
  );

const boSchema = new Schema<IBo>(
  {
    protocolNumber: {
      type: String,
      required: true,
      unique: true,
      immutable: true,
      index: true
    },

    occurrence: {
      type: Schema.Types.ObjectId,
      ref: "Occurrence",
      required: true,
      index: true
    },

    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 150
    },

    nature: {
      type: String,
      enum: [
        "ABORDAGEM",
        "ACIDENTE",
        "FURTO",
        "ROUBO",
        "DANO",
        "PERTURBACAO",
        "DESAPARECIMENTO",
        "OUTRA"
      ],
      required: true
    },

    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 5000
    },

    eventDateTime: {
      type: Date,
      required: true,
      index: true
    },

    eventLocation: {
      type: String,
      required: true,
      trim: true,
      maxlength: 250
    },

    reporterName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },

    status: {
      type: String,
      enum: [
        "RASCUNHO",
        "REGISTRADO",
        "EM_ANALISE",
        "CONCLUIDO",
        "CANCELADO"
      ],
      default: "RASCUNHO",
      index: true
    },

    statusHistory: {
      type: [statusHistorySchema],
      default: []
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      immutable: true
    },

    registeredAt: Date,

    reviewedBy: {
      type: Schema.Types.ObjectId,
      ref: "User"
    },

    reviewedAt: Date,

    reviewNotes: {
      type: String,
      trim: true,
      maxlength: 1000
    }
  },
  {
    timestamps: true
  }
);

export const Bulletin = mongoose.model<IBo>(
  "Bulletin",
  boSchema
);