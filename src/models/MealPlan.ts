import mongoose, { Schema, type InferSchemaType } from "mongoose";

const mealPlanSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    params: { type: Schema.Types.Mixed, required: true },
    markdown: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export type MealPlanDoc = InferSchemaType<typeof mealPlanSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const MealPlan = mongoose.model("MealPlan", mealPlanSchema);
