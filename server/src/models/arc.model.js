import mongoose from "mongoose";

const arcSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true,
    },
    title: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 80,
    },
    status: {
        type: String,
        enum: ["ALL", "VILLAIN", "MID", "FINAL"],
        default: "VILLAIN",
    },
    tapeColor: {
        type: String,
        enum: ["lime", "cyan", "pink", "orange", "purple", "dark"],
        default: "lime",
    },
    tapeText: {
        type: String,
        maxLength: 15,
        default: "",
    },
    approachArr: {
        type: [
            {
                tabName: {
                    type: String,
                    required: true,
                    minlength: 3,
                },
                name: {
                    type: String,
                    required: true,
                    minlength: 3,
                },
                language: {
                    type: String,
                    required: true,
                    enum: ["cpp", "java", "python", "javascript", "typescript", "c", "go", "rust"],
                },
                code: {
                    type: String,
                }
            }
        ],
        validate: {
            validator: function (arr) {
                return Array.isArray(arr) && arr.length > 0;
            },
            message: "At least one approach is required in approachArr.",
        },
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
}, { timestamps: true });

const arcModel = mongoose.model("arc", arcSchema);

export default arcModel;