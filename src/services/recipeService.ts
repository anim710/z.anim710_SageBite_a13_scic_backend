import mongoose from "mongoose";
import { Recipe } from "../models/Recipe.js";
import { AppError } from "../middleware/errorHandler.js";
import type { z } from "zod";
import type { recipeCreateSchema, recipeListQuerySchema } from "../validators/schemas.js";

function serializeRecipe(doc: InstanceType<typeof Recipe>) {
  const o = doc.toObject();
  return {
    id: doc._id.toString(),
    ownerId: o.ownerId?.toString?.() ?? String(o.ownerId),
    title: o.title,
    description: o.description,
    fullDescription: o.fullDescription,
    image: o.image,
    images: o.images?.length ? o.images : [o.image],
    cuisine: o.cuisine,
    difficulty: o.difficulty,
    timeMinutes: o.timeMinutes,
    rating: o.rating,
    calories: o.calories,
    servings: o.servings,
    ingredients: o.ingredients,
    instructions: o.instructions,
    tags: o.tags,
    reviews: o.reviews ?? [],
    createdAt: o.createdAt,
  };
}

export async function listRecipes(query: z.infer<typeof recipeListQuerySchema>) {
  const filter: Record<string, unknown> = {};
  if (query.cuisine) filter.cuisine = new RegExp(`^${query.cuisine}$`, "i");
  if (query.difficulty) filter.difficulty = query.difficulty;
  if (query.q) filter.$text = { $search: query.q };

  let sort: Record<string, 1 | -1> = { createdAt: -1 };
  if (query.sort === "rating") sort = { rating: -1 };
  if (query.sort === "time") sort = { timeMinutes: 1 };

  const skip = (query.page - 1) * query.limit;
  const [items, total] = await Promise.all([
    Recipe.find(filter).sort(sort).skip(skip).limit(query.limit),
    Recipe.countDocuments(filter),
  ]);

  return {
    items: items.map(serializeRecipe),
    total,
    page: query.page,
    pageCount: Math.max(1, Math.ceil(total / query.limit)),
  };
}

export async function getRecipeById(id: string) {
  if (!mongoose.isValidObjectId(id)) throw new AppError("Recipe not found", 404);
  const recipe = await Recipe.findById(id);
  if (!recipe) throw new AppError("Recipe not found", 404);
  return serializeRecipe(recipe);
}

export async function createRecipe(
  ownerId: string,
  input: z.infer<typeof recipeCreateSchema>
) {
  const image =
    input.image ||
    input.images?.[0] ||
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80";

  const recipe = await Recipe.create({
    ...input,
    image,
    images: input.images?.length ? input.images : [image],
    ownerId,
    tags: input.tags ?? [],
  });
  return serializeRecipe(recipe);
}

export async function deleteRecipe(id: string, userId: string) {
  if (!mongoose.isValidObjectId(id)) throw new AppError("Recipe not found", 404);
  const recipe = await Recipe.findById(id);
  if (!recipe) throw new AppError("Recipe not found", 404);
  if (recipe.ownerId.toString() !== userId) {
    throw new AppError("Not allowed to delete this recipe", 403);
  }
  await recipe.deleteOne();
  return { ok: true as const };
}

export async function listMine(userId: string) {
  const items = await Recipe.find({ ownerId: userId }).sort({ createdAt: -1 });
  return { items: items.map(serializeRecipe) };
}

export async function relatedRecipes(id: string, cuisine: string, limit = 4) {
  const items = await Recipe.find({
    _id: { $ne: id },
    cuisine: new RegExp(`^${cuisine}$`, "i"),
  })
    .sort({ rating: -1 })
    .limit(limit);
  return items.map(serializeRecipe);
}

export async function cuisineStats() {
  return Recipe.aggregate([
    { $group: { _id: "$cuisine", count: { $sum: 1 }, avgCalories: { $avg: "$calories" } } },
    { $sort: { count: -1 } },
  ]);
}
