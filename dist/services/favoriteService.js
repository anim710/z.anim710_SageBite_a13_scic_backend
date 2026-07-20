import { Favorite } from "../models/Favorite.js";
import { AppError } from "../middleware/errorHandler.js";
import mongoose from "mongoose";
export async function listFavoriteIds(userId) {
    const favs = await Favorite.find({ userId }).select("recipeId");
    return { ids: favs.map((f) => f.recipeId.toString()) };
}
export async function addFavorite(userId, recipeId) {
    if (!mongoose.isValidObjectId(recipeId))
        throw new AppError("Invalid recipe", 400);
    await Favorite.updateOne({ userId, recipeId }, { $setOnInsert: { userId, recipeId } }, { upsert: true });
    return listFavoriteIds(userId);
}
export async function removeFavorite(userId, recipeId) {
    if (!mongoose.isValidObjectId(recipeId))
        throw new AppError("Invalid recipe", 400);
    await Favorite.deleteOne({ userId, recipeId });
    return listFavoriteIds(userId);
}
