import mongoose, { Schema } from "mongoose";
const mealPlanSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    params: { type: Schema.Types.Mixed, required: true },
    markdown: { type: String, required: true },
}, { timestamps: { createdAt: true, updatedAt: false } });
export const MealPlan = mongoose.model("MealPlan", mealPlanSchema);
