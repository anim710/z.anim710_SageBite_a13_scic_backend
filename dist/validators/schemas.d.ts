import { z } from "zod";
export declare const registerSchema: z.ZodObject<{
    name: z.ZodString;
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    name: string;
    email: string;
    password: string;
}, {
    name: string;
    email: string;
    password: string;
}>;
export declare const loginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export declare const recipeCreateSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodString;
    fullDescription: z.ZodString;
    image: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    images: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    cuisine: z.ZodString;
    difficulty: z.ZodEnum<["easy", "medium", "hard"]>;
    timeMinutes: z.ZodNumber;
    calories: z.ZodNumber;
    servings: z.ZodOptional<z.ZodNumber>;
    ingredients: z.ZodArray<z.ZodString, "many">;
    instructions: z.ZodArray<z.ZodString, "many">;
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    rating: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    title: string;
    description: string;
    fullDescription: string;
    cuisine: string;
    difficulty: "easy" | "medium" | "hard";
    timeMinutes: number;
    calories: number;
    ingredients: string[];
    instructions: string[];
    image?: string | undefined;
    images?: string[] | undefined;
    servings?: number | undefined;
    tags?: string[] | undefined;
    rating?: number | undefined;
}, {
    title: string;
    description: string;
    fullDescription: string;
    cuisine: string;
    difficulty: "easy" | "medium" | "hard";
    timeMinutes: number;
    calories: number;
    ingredients: string[];
    instructions: string[];
    image?: string | undefined;
    images?: string[] | undefined;
    servings?: number | undefined;
    tags?: string[] | undefined;
    rating?: number | undefined;
}>;
export declare const recipeListQuerySchema: z.ZodObject<{
    q: z.ZodOptional<z.ZodString>;
    cuisine: z.ZodOptional<z.ZodString>;
    difficulty: z.ZodOptional<z.ZodEnum<["easy", "medium", "hard"]>>;
    sort: z.ZodDefault<z.ZodOptional<z.ZodEnum<["rating", "time", "newest"]>>>;
    page: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    limit: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    sort: "rating" | "time" | "newest";
    page: number;
    limit: number;
    cuisine?: string | undefined;
    difficulty?: "easy" | "medium" | "hard" | undefined;
    q?: string | undefined;
}, {
    sort?: "rating" | "time" | "newest" | undefined;
    cuisine?: string | undefined;
    difficulty?: "easy" | "medium" | "hard" | undefined;
    q?: string | undefined;
    page?: number | undefined;
    limit?: number | undefined;
}>;
export declare const chatSchema: z.ZodObject<{
    message: z.ZodString;
    sessionId: z.ZodOptional<z.ZodString>;
    history: z.ZodOptional<z.ZodArray<z.ZodObject<{
        role: z.ZodEnum<["user", "assistant"]>;
        content: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        role: "user" | "assistant";
        content: string;
    }, {
        role: "user" | "assistant";
        content: string;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    message: string;
    sessionId?: string | undefined;
    history?: {
        role: "user" | "assistant";
        content: string;
    }[] | undefined;
}, {
    message: string;
    sessionId?: string | undefined;
    history?: {
        role: "user" | "assistant";
        content: string;
    }[] | undefined;
}>;
export declare const mealPlanSchema: z.ZodObject<{
    days: z.ZodDefault<z.ZodNumber>;
    calorieTarget: z.ZodDefault<z.ZodNumber>;
    dietaryRestrictions: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodString, "many">>>;
    cuisinePrefs: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodString, "many">>>;
    detailLevel: z.ZodDefault<z.ZodOptional<z.ZodEnum<["short", "medium", "long"]>>>;
}, "strip", z.ZodTypeAny, {
    days: number;
    calorieTarget: number;
    dietaryRestrictions: string[];
    cuisinePrefs: string[];
    detailLevel: "medium" | "short" | "long";
}, {
    days?: number | undefined;
    calorieTarget?: number | undefined;
    dietaryRestrictions?: string[] | undefined;
    cuisinePrefs?: string[] | undefined;
    detailLevel?: "medium" | "short" | "long" | undefined;
}>;
export declare const recommendSchema: z.ZodObject<{
    preferences: z.ZodOptional<z.ZodString>;
    cuisine: z.ZodOptional<z.ZodString>;
    difficulty: z.ZodOptional<z.ZodEnum<["easy", "medium", "hard"]>>;
    maxTime: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    cuisine?: string | undefined;
    difficulty?: "easy" | "medium" | "hard" | undefined;
    preferences?: string | undefined;
    maxTime?: number | undefined;
}, {
    cuisine?: string | undefined;
    difficulty?: "easy" | "medium" | "hard" | undefined;
    preferences?: string | undefined;
    maxTime?: number | undefined;
}>;
