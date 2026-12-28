import mongoose, { Schema } from "mongoose";

interface IPersonSequence {
  key: string;
  value: number;
}

const personSequenceSchema = new Schema<IPersonSequence>({
  key: {
    type: String,
    required: true,
    unique: true,
  },

  value: {
    type: Number,
    default: 0,
  },
});

export const PersonSequence = mongoose.model<IPersonSequence>(
  "PersonSequence",
  personSequenceSchema,
);
