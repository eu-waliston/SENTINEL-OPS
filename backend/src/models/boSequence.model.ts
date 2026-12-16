import mongoose, { Schema } from "mongoose";

interface IBoSequence {
  key: string;
  value: number;
}

const boSequenceSchema = new Schema<IBoSequence>({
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

export const BoSequence = mongoose.model<IBoSequence>(
  "BoSequence",
  boSequenceSchema,
);
