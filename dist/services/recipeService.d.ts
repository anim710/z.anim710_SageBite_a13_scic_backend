import mongoose from "mongoose";
import type { z } from "zod";
import type { recipeCreateSchema, recipeListQuerySchema } from "../validators/schemas.js";
export declare function listRecipes(query: z.infer<typeof recipeListQuerySchema>): Promise<{
    items: {
        id: string;
        ownerId: string;
        title: string;
        description: string;
        fullDescription: string;
        image: string;
        images: string[];
        cuisine: string;
        difficulty: "easy" | "medium" | "hard";
        timeMinutes: number;
        rating: number;
        calories: number;
        servings: number;
        ingredients: string[];
        instructions: string[];
        tags: string[];
        reviews: mongoose.Types.DocumentArray<{
            createdAt: NativeDate;
            rating?: number | null | undefined;
            comment?: string | null | undefined;
            author?: string | null | undefined;
        }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
            createdAt: NativeDate;
            rating?: number | null | undefined;
            comment?: string | null | undefined;
            author?: string | null | undefined;
        }> & {
            createdAt: NativeDate;
            rating?: number | null | undefined;
            comment?: string | null | undefined;
            author?: string | null | undefined;
        }>;
        createdAt: NativeDate;
    }[];
    total: number;
    page: number;
    pageCount: number;
}>;
export declare function getRecipeById(id: string): Promise<{
    id: string;
    ownerId: string;
    title: string;
    description: string;
    fullDescription: string;
    image: string;
    images: string[];
    cuisine: string;
    difficulty: "easy" | "medium" | "hard";
    timeMinutes: number;
    rating: number;
    calories: number;
    servings: number;
    ingredients: string[];
    instructions: string[];
    tags: string[];
    reviews: mongoose.Types.DocumentArray<{
        createdAt: NativeDate;
        rating?: number | null | undefined;
        comment?: string | null | undefined;
        author?: string | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        createdAt: NativeDate;
        rating?: number | null | undefined;
        comment?: string | null | undefined;
        author?: string | null | undefined;
    }> & {
        createdAt: NativeDate;
        rating?: number | null | undefined;
        comment?: string | null | undefined;
        author?: string | null | undefined;
    }>;
    createdAt: NativeDate;
}>;
export declare function createRecipe(ownerId: string, input: z.infer<typeof recipeCreateSchema>): Promise<{
    id: string;
    ownerId: string;
    title: string;
    description: string;
    fullDescription: string;
    image: string;
    images: string[];
    cuisine: string;
    difficulty: "easy" | "medium" | "hard";
    timeMinutes: number;
    rating: number;
    calories: number;
    servings: number;
    ingredients: string[];
    instructions: string[];
    tags: string[];
    reviews: mongoose.Types.DocumentArray<{
        createdAt: NativeDate;
        rating?: number | null | undefined;
        comment?: string | null | undefined;
        author?: string | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        createdAt: NativeDate;
        rating?: number | null | undefined;
        comment?: string | null | undefined;
        author?: string | null | undefined;
    }> & {
        createdAt: NativeDate;
        rating?: number | null | undefined;
        comment?: string | null | undefined;
        author?: string | null | undefined;
    }>;
    createdAt: NativeDate;
}>;
export declare function deleteRecipe(id: string, userId: string): Promise<{
    ok: true;
}>;
export declare function listMine(userId: string): Promise<{
    items: {
        id: string;
        ownerId: string;
        title: string;
        description: string;
        fullDescription: string;
        image: string;
        images: string[];
        cuisine: string;
        difficulty: "easy" | "medium" | "hard";
        timeMinutes: number;
        rating: number;
        calories: number;
        servings: number;
        ingredients: string[];
        instructions: string[];
        tags: string[];
        reviews: mongoose.Types.DocumentArray<{
            createdAt: NativeDate;
            rating?: number | null | undefined;
            comment?: string | null | undefined;
            author?: string | null | undefined;
        }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
            createdAt: NativeDate;
            rating?: number | null | undefined;
            comment?: string | null | undefined;
            author?: string | null | undefined;
        }> & {
            createdAt: NativeDate;
            rating?: number | null | undefined;
            comment?: string | null | undefined;
            author?: string | null | undefined;
        }>;
        createdAt: NativeDate;
    }[];
}>;
export declare function relatedRecipes(id: string, cuisine: string, limit?: number): Promise<{
    id: string;
    ownerId: string;
    title: string;
    description: string;
    fullDescription: string;
    image: string;
    images: string[];
    cuisine: string;
    difficulty: "easy" | "medium" | "hard";
    timeMinutes: number;
    rating: number;
    calories: number;
    servings: number;
    ingredients: string[];
    instructions: string[];
    tags: string[];
    reviews: mongoose.Types.DocumentArray<{
        createdAt: NativeDate;
        rating?: number | null | undefined;
        comment?: string | null | undefined;
        author?: string | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        createdAt: NativeDate;
        rating?: number | null | undefined;
        comment?: string | null | undefined;
        author?: string | null | undefined;
    }> & {
        createdAt: NativeDate;
        rating?: number | null | undefined;
        comment?: string | null | undefined;
        author?: string | null | undefined;
    }>;
    createdAt: NativeDate;
}[]>;
export declare function cuisineStats(): Promise<any[]>;
