import mongoose, { Schema, type InferSchemaType } from "mongoose";

const recipeSchema = new Schema(
  {
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    fullDescription: { type: String, required: true },
    image: { type: String, required: true },
    images: [{ type: String }],
    cuisine: { type: String, required: true, index: true },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      required: true,
      index: true,
    },
    timeMinutes: { type: Number, required: true },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    calories: { type: Number, required: true },
    servings: { type: Number, default: 4 },
    ingredients: [{ type: String }],
    instructions: [{ type: String }],
    tags: [{ type: String }],
    reviews: [
      {
        author: String,
        rating: Number,
        comment: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

recipeSchema.index({ title: "text", description: "text", tags: "text" });

export type RecipeDoc = InferSchemaType<typeof recipeSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Recipe = mongoose.model("Recipe", recipeSchema);
