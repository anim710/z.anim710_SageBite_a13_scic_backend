import mongoose, { Schema } from "mongoose";
const userSchema = new Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String },
    googleId: { type: String, sparse: true },
    avatar: { type: String },
}, { timestamps: { createdAt: true, updatedAt: false } });
export const User = mongoose.model("User", userSchema);
