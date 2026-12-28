import mongoose, { Document, Schema } from "mongoose";

export type PersonStatus = "ATIVO" | "INATIVO" | "ARQUIVADO";

export interface IPerson extends Document {
  referenceCode: string;
  fullName: string;
  alias?: string;
  notes?: string;
  status: PersonStatus;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const personSchema = new Schema<IPerson>(
  {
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
  },
  {
    timestamps: true,
  },
);

personSchema.index({
  fullName: 1,
  status: 1,
});

export const Person = mongoose.model<IPerson>("Person", personSchema);
