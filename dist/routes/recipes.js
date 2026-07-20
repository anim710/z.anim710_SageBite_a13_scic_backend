import { Router } from "express";
import { validate } from "../middleware/validate.js";
import { requireAuth } from "../middleware/auth.js";
import { recipeCreateSchema, recipeListQuerySchema } from "../validators/schemas.js";
import * as recipeService from "../services/recipeService.js";
export const recipesRouter = Router();
recipesRouter.get("/", validate(recipeListQuerySchema, "query"), async (req, res, next) => {
    try {
        const data = await recipeService.listRecipes(req.query);
        res.json(data);
    }
    catch (e) {
        next(e);
    }
});
recipesRouter.get("/mine", requireAuth, async (req, res, next) => {
    try {
        const data = await recipeService.listMine(req.user.sub);
        res.json(data);
    }
    catch (e) {
        next(e);
    }
});
recipesRouter.get("/stats/cuisine", async (_req, res, next) => {
    try {
        const data = await recipeService.cuisineStats();
        res.json({ items: data });
    }
    catch (e) {
        next(e);
    }
});
recipesRouter.get("/:id", async (req, res, next) => {
    try {
        const recipe = await recipeService.getRecipeById(req.params.id);
        const related = await recipeService.relatedRecipes(recipe.id, recipe.cuisine);
        res.json({ recipe, related });
    }
    catch (e) {
        next(e);
    }
});
recipesRouter.post("/", requireAuth, validate(recipeCreateSchema), async (req, res, next) => {
    try {
        const recipe = await recipeService.createRecipe(req.user.sub, req.body);
        res.status(201).json({ recipe });
    }
    catch (e) {
        next(e);
    }
});
recipesRouter.delete("/:id", requireAuth, async (req, res, next) => {
    try {
        const result = await recipeService.deleteRecipe(req.params.id, req.user.sub);
        res.json(result);
    }
    catch (e) {
        next(e);
    }
});
