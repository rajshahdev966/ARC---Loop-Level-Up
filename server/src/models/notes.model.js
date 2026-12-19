import mongoose from "mongoose";

const notesSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true,
    },
    type: {
        type: String,
        enum: ["L", "W"],
    },
    badgeText: {
        type: String,
        enum: ["L", "W"],
    },
    badgeText: {
        type: String,
        required: true,
    },
    bgFront: {
        type: String,
        enum: ["yellow", "pink", "cyan", "peach", "lime", "lavender"],
    },
    language: {
        type: String,
        enum: ["cpp", "java", "python", "javascript", "typescript", "c", "go", "rust"],
    },
    quote: {
        type: String,
        required: true,
    },
    title: {
        type: String,
        required: true,
        minlength: 5,
    },
    codeSnippet: {
        type: String,
        required: true,

    },
    tilt: {
        type: String,
        enum: ["-rotate-1", "rotate-1"],
        default: "rotate-1",
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
}, {timestamps: true});


const notesModel = mongoose.model("notes", notesSchema);

export default notesModel;