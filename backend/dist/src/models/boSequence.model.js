import mongoose, { Schema } from "mongoose";
const boSequenceSchema = new Schema({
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
export const BoSequence = mongoose.model("BoSequence", boSequenceSchema);
