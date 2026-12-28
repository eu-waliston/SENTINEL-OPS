import mongoose, { Document, Schema } from "mongoose";

export type PersonTargetType = "OCCURRENCE" | "BULLETIN";

export type PersonRelationship =
  | "COMUNICANTE"
  | "VITIMA"
  | "TESTEMUNHA"
  | "ENVOLVIDO"
  | "RESPONSAVEL"
  | "OUTRO";

export interface IPersonLink extends Document {
  person: mongoose.Types.ObjectId;

  targetType: PersonTargetType;
  targetModel: "Occurrence" | "Bulletin";
  target: mongoose.Types.ObjectId;

  relationship: PersonRelationship;

  description?: string;

  createdBy: mongoose.Types.ObjectId;

  createdAt: Date;
  updatedAt: Date;
}

const personLinkSchema = new Schema<IPersonLink>(
  {
    person: {
      type: Schema.Types.ObjectId,
      ref: "Person",
      required: true,
      index: true,
    },

    targetType: {
      type: String,
      enum: ["OCCURRENCE", "BULLETIN"],
      required: true,
    },

    targetModel: {
      type: String,
      enum: ["Occurrence", "Bulletin"],
      required: true,
    },

    target: {
      type: Schema.Types.ObjectId,
      refPath: "targetModel",
      required: true,
    },

    relationship: {
      type: String,
      enum: [
        "COMUNICANTE",
        "VITIMA",
        "TESTEMUNHA",
        "ENVOLVIDO",
        "RESPONSAVEL",
        "OUTRO",
      ],
      required: true,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500,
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

personLinkSchema.index(
  {
    person: 1,
    targetModel: 1,
    target: 1,
    relationship: 1,
  },
  {
    unique: true,
  },
);

export const PersonLink = mongoose.model<IPersonLink>(
  "PersonLink",
  personLinkSchema,
);
