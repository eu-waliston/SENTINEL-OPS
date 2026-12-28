import mongoose, { Schema } from "mongoose";
const personSequenceSchema = new Schema({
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
export const PersonSequence = mongoose.model("PersonSequence", personSequenceSchema);
