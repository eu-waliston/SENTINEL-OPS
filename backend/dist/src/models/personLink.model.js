import mongoose, { Schema } from "mongoose";
const personLinkSchema = new Schema({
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
}, {
    timestamps: true,
});
personLinkSchema.index({
    person: 1,
    targetModel: 1,
    target: 1,
    relationship: 1,
}, {
    unique: true,
});
export const PersonLink = mongoose.model("PersonLink", personLinkSchema);
