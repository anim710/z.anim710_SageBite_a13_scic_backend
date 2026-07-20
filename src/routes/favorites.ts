import { Router } from "express";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";
import * as favoriteService from "../services/favoriteService.js";

export const favoritesRouter = Router();

favoritesRouter.use(requireAuth);

favoritesRouter.get("/", async (req: AuthedRequest, res, next) => {
  try {
    const data = await favoriteService.listFavoriteIds(req.user!.sub);
    res.json(data);
  } catch (e) {
    next(e);
  }
});

favoritesRouter.post("/:recipeId", async (req: AuthedRequest, res, next) => {
  try {
    const data = await favoriteService.addFavorite(req.user!.sub, req.params.recipeId);
    res.json(data);
  } catch (e) {
    next(e);
  }
});

favoritesRouter.delete("/:recipeId", async (req: AuthedRequest, res, next) => {
  try {
    const data = await favoriteService.removeFavorite(req.user!.sub, req.params.recipeId);
    res.json(data);
  } catch (e) {
    next(e);
  }
});
