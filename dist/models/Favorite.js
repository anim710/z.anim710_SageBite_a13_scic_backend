import mongoose, { Schema } from "mongoose";
const favoriteSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    recipeId: { type: Schema.Types.ObjectId, ref: "Recipe", required: true },
}, { timestamps: { createdAt: true, updatedAt: false } });
favoriteSchema.index({ userId: 1, recipeId: 1 }, { unique: true });
export const Favorite = mongoose.model("Favorite", favoriteSchema);
