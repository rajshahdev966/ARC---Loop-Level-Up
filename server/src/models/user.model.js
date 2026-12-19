import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    handle: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 30,
        unique: true,
        match: /^@[a-zA-Z0-9_]+$/,
    },
    archetype: {
        type: String,
        required: true,
        enum: [
            "O(1) Whisperer",
            "LeetCode Cooker",
            "Recursion Friend",
            "Leak Mechanic",
            "DP Table Tactician",
            "Hash Map Menace",
            "Heap Hype Beast",
            "Backtracking Bestie",
            "Greedy Algorithm Gremlin",
            "Edge Case Enforcer",
            "Big O Believer",
            "Debugging Dweller"
        ],
        default : "O(1) Whisperer",
    },
    email: {
        unique: true,
        type: String,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        required: true
    },
    passwordHash: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    refreshToken: {
        type: String,
        default: null,
    },
})


const userModel = mongoose.model("user", userSchema);

export default userModel;
