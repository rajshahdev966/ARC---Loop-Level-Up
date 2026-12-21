import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    handle: {
        type: String,
        minlength: 3,
        maxlength: 30,
        unique: true,
        sparse: true,
        match: /^@[a-zA-Z0-9_]+$/,
    },
    archetype: {
        type: String,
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
        select: false,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    refreshToken: {
        type: String,
        default: null,
    },
    googleId: {
        type: String,
        unique: true,
        sparse: true,
    },
    isProfileComplete: {
        type: Boolean,
        default: false,
    }
})


const userModel = mongoose.model("user", userSchema);

export default userModel;
