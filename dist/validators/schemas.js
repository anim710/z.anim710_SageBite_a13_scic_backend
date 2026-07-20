import { z } from "zod";
export const registerSchema = z.object({
    name: z.string().min(2).max(80),
    email: z.string().email(),
    password: z.string().min(8).max(100),
});
export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1),
});
export const recipeCreateSchema = z.object({
    title: z.string().min(2).max(120),
    description: z.string().min(10).max(300),
    fullDescription: z.string().min(20).max(5000),
    image: z.string().url().optional().or(z.literal("")),
    images: z.array(z.string().url()).optional(),
    cuisine: z.string().min(2).max(40),
    difficulty: z.enum(["easy", "medium", "hard"]),
    timeMinutes: z.coerce.number().int().min(1).max(600),
    calories: z.coerce.number().int().min(1).max(5000),
    servings: z.coerce.number().int().min(1).max(20).optional(),
    ingredients: z.array(z.string().min(1)).min(1),
    instructions: z.array(z.string().min(1)).min(1),
    tags: z.array(z.string()).optional(),
    rating: z.coerce.number().min(0).max(5).optional(),
});
export const recipeListQuerySchema = z.object({
    q: z.string().optional(),
    cuisine: z.string().optional(),
    difficulty: z.enum(["easy", "medium", "hard"]).optional(),
    sort: z.enum(["rating", "time", "newest"]).optional().default("newest"),
    page: z.coerce.number().int().min(1).optional().default(1),
    limit: z.coerce.number().int().min(1).max(48).optional().default(12),
});
export const chatSchema = z.object({
    message: z.string().min(1).max(4000),
    sessionId: z.string().optional(),
    history: z
        .array(z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string(),
    }))
        .optional(),
});
export const mealPlanSchema = z.object({
    days: z.coerce.number().int().min(1).max(14).default(7),
    calorieTarget: z.coerce.number().int().min(800).max(5000).default(2000),
    dietaryRestrictions: z.array(z.string()).optional().default([]),
    cuisinePrefs: z.array(z.string()).optional().default([]),
    detailLevel: z.enum(["short", "medium", "long"]).optional().default("medium"),
});
export const recommendSchema = z.object({
    preferences: z.string().optional(),
    cuisine: z.string().optional(),
    difficulty: z.enum(["easy", "medium", "hard"]).optional(),
    maxTime: z.coerce.number().int().optional(),
});
