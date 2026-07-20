import { Router } from "express";
import multer from "multer";
import rateLimit from "express-rate-limit";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { chatSchema, mealPlanSchema, recommendSchema } from "../validators/schemas.js";
import { demoChatReply, demoImageAnalysis, demoMealPlan, demoRecommendations, generateText, isQuotaError, parseJsonLoose, streamImageAnalysis, streamText, systemPrompt, trickleText, } from "../services/geminiService.js";
import { Recipe } from "../models/Recipe.js";
import { Favorite } from "../models/Favorite.js";
import { ChatSession } from "../models/ChatSession.js";
import { MealPlan } from "../models/MealPlan.js";
import { env } from "../config/env.js";
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 8 * 1024 * 1024 },
});
export const aiRouter = Router();
/** Soft client-facing limit — discourages rapid-fire clicks. */
const aiLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 6,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many AI requests — wait a minute and try again." },
});
aiRouter.use(requireAuth, aiLimiter);
function beginSse(res) {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();
}
function writeSse(res, text) {
    if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify({ text })}\n\n`);
    }
}
function endSse(res) {
    if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
        res.end();
    }
}
function failSse(res, message) {
    if (!res.headersSent) {
        return false;
    }
    if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify({ error: message })}\n\n`);
        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
        res.end();
    }
    return true;
}
async function streamOrFallback(res, live, fallback) {
    try {
        for await (const chunk of live()) {
            writeSse(res, chunk);
        }
    }
    catch (err) {
        console.warn("Gemini stream failed, using fallback:", isQuotaError(err) ? "quota" : err);
        if (isQuotaError(err) || env.GEMINI_API_KEY) {
            for await (const chunk of trickleText(fallback)) {
                writeSse(res, chunk);
            }
        }
        else {
            throw err;
        }
    }
}
aiRouter.post("/chat", validate(chatSchema), async (req, res, next) => {
    try {
        const { message, sessionId, history } = req.body;
        beginSse(res);
        let full = "";
        if (!env.GEMINI_API_KEY) {
            full = demoChatReply(message);
            for await (const chunk of trickleText(full))
                writeSse(res, chunk);
        }
        else {
            const pieces = [];
            await streamOrFallback(res, async function* () {
                for await (const chunk of streamText({
                    system: systemPrompt("Help with cooking questions, substitutions, techniques, and SageBite recipe discovery."),
                    user: message,
                    history,
                })) {
                    pieces.push(chunk);
                    yield chunk;
                }
            }, demoChatReply(message));
            full = pieces.join("") || demoChatReply(message);
        }
        endSse(res);
        try {
            const msgs = [
                ...(history ?? []).map((m) => ({ ...m, at: new Date() })),
                { role: "user", content: message, at: new Date() },
                { role: "assistant", content: full, at: new Date() },
            ];
            if (sessionId) {
                await ChatSession.findByIdAndUpdate(sessionId, { messages: msgs, userId: req.user.sub });
            }
            else {
                await ChatSession.create({ userId: req.user.sub, messages: msgs });
            }
        }
        catch {
            // persistence is best-effort
        }
    }
    catch (e) {
        if (!failSse(res, e instanceof Error ? e.message : "Chat failed"))
            next(e);
    }
});
aiRouter.post("/meal-plan", validate(mealPlanSchema), async (req, res, next) => {
    try {
        const params = req.body;
        beginSse(res);
        const prompt = `Create a ${params.days}-day meal plan targeting ~${params.calorieTarget} kcal/day.
Dietary restrictions: ${(params.dietaryRestrictions || []).join(", ") || "none"}.
Cuisine preferences: ${(params.cuisinePrefs || []).join(", ") || "any"}.
Detail level: ${params.detailLevel}.
Include daily meals (breakfast, lunch, dinner, snack), approximate calories, and a consolidated grocery list.
Format in markdown.`;
        let full = "";
        if (!env.GEMINI_API_KEY) {
            full = demoMealPlan(params);
            for await (const chunk of trickleText(full))
                writeSse(res, chunk);
        }
        else {
            const pieces = [];
            await streamOrFallback(res, async function* () {
                for await (const chunk of streamText({
                    system: systemPrompt("You generate practical, delicious meal plans for home cooks."),
                    user: prompt,
                })) {
                    pieces.push(chunk);
                    yield chunk;
                }
            }, demoMealPlan(params));
            full = pieces.join("") || demoMealPlan(params);
        }
        endSse(res);
        await MealPlan.create({ userId: req.user.sub, params, markdown: full });
    }
    catch (e) {
        if (!failSse(res, e instanceof Error ? e.message : "Meal plan failed"))
            next(e);
    }
});
aiRouter.post("/recommend", validate(recommendSchema), async (req, res, next) => {
    try {
        const { preferences, cuisine, difficulty, maxTime } = req.body;
        const favIds = await Favorite.find({ userId: req.user.sub }).select("recipeId");
        const favRecipes = await Recipe.find({
            _id: { $in: favIds.map((f) => f.recipeId) },
        }).limit(12);
        const poolFilter = {};
        if (cuisine)
            poolFilter.cuisine = new RegExp(`^${cuisine}$`, "i");
        if (difficulty)
            poolFilter.difficulty = difficulty;
        if (maxTime)
            poolFilter.timeMinutes = { $lte: maxTime };
        const pool = await Recipe.find(poolFilter).sort({ rating: -1 }).limit(24);
        const catalog = pool.map((r) => ({
            id: r._id.toString(),
            title: r.title,
            cuisine: r.cuisine,
            difficulty: r.difficulty,
            timeMinutes: r.timeMinutes,
            calories: r.calories,
            tags: r.tags,
        }));
        const favTitles = favRecipes.map((r) => r.title);
        const enrich = (recs) => recs.map((rec) => {
            const match = catalog.find((c) => c.title.toLowerCase() === rec.title.toLowerCase());
            return { ...rec, recipeId: match?.id, recipe: match };
        });
        if (!env.GEMINI_API_KEY) {
            const demo = demoRecommendations(catalog.map((c) => c.title));
            return res.json({ recommendations: enrich(demo.recommendations) });
        }
        try {
            const text = await generateText({
                system: systemPrompt('Return ONLY valid JSON: {"recommendations":[{"title":"...","reason":"...","fitScore":0-100}]}'),
                user: `User preferences: ${preferences || "balanced home cooking"}.
Favorite recipes: ${favTitles.join(", ") || "none yet"}.
Available recipes (choose from these titles only):
${JSON.stringify(catalog, null, 2)}

Recommend 5–8 recipes with short reasons and fitScore.`,
            });
            const parsed = parseJsonLoose(text);
            return res.json({ recommendations: enrich(parsed.recommendations || []) });
        }
        catch (err) {
            console.warn("Recommend Gemini failed, demo fallback:", isQuotaError(err) ? "quota" : err);
            const demo = demoRecommendations(catalog.map((c) => c.title));
            return res.json({ recommendations: enrich(demo.recommendations) });
        }
    }
    catch (e) {
        next(e);
    }
});
aiRouter.post("/analyze-image", upload.single("image"), async (req, res, next) => {
    try {
        beginSse(res);
        const prompt = req.body?.prompt ||
            "Identify the dish or ingredients. Suggest 3 recipes, estimated nutrition, and cooking tips. Use markdown.";
        if (!env.GEMINI_API_KEY || !req.file) {
            for await (const chunk of trickleText(demoImageAnalysis())) {
                writeSse(res, chunk);
            }
            endSse(res);
            return;
        }
        const b64 = req.file.buffer.toString("base64");
        await streamOrFallback(res, async function* () {
            for await (const chunk of streamImageAnalysis({
                system: systemPrompt("You analyze food photos and pantry images for home cooks."),
                prompt,
                mimeType: req.file.mimetype,
                data: b64,
            })) {
                yield chunk;
            }
        }, demoImageAnalysis());
        endSse(res);
    }
    catch (e) {
        if (!failSse(res, e instanceof Error ? e.message : "Analyze failed"))
            next(e);
    }
});
