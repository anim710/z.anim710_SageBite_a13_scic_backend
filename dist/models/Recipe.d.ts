import mongoose, { type InferSchemaType } from "mongoose";
declare const recipeSchema: mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: {
        createdAt: true;
        updatedAt: true;
    };
}, {
    title: string;
    description: string;
    fullDescription: string;
    image: string;
    images: string[];
    cuisine: string;
    difficulty: "easy" | "medium" | "hard";
    timeMinutes: number;
    calories: number;
    servings: number;
    ingredients: string[];
    instructions: string[];
    tags: string[];
    rating: number;
    ownerId: mongoose.Types.ObjectId;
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
    updatedAt: NativeDate;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    title: string;
    description: string;
    fullDescription: string;
    image: string;
    images: string[];
    cuisine: string;
    difficulty: "easy" | "medium" | "hard";
    timeMinutes: number;
    calories: number;
    servings: number;
    ingredients: string[];
    instructions: string[];
    tags: string[];
    rating: number;
    ownerId: mongoose.Types.ObjectId;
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
    updatedAt: NativeDate;
}>, {}, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
    timestamps: {
        createdAt: true;
        updatedAt: true;
    };
}>> & mongoose.FlatRecord<{
    title: string;
    description: string;
    fullDescription: string;
    image: string;
    images: string[];
    cuisine: string;
    difficulty: "easy" | "medium" | "hard";
    timeMinutes: number;
    calories: number;
    servings: number;
    ingredients: string[];
    instructions: string[];
    tags: string[];
    rating: number;
    ownerId: mongoose.Types.ObjectId;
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
    updatedAt: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export type RecipeDoc = InferSchemaType<typeof recipeSchema> & {
    _id: mongoose.Types.ObjectId;
};
export declare const Recipe: mongoose.Model<{
    title: string;
    description: string;
    fullDescription: string;
    image: string;
    images: string[];
    cuisine: string;
    difficulty: "easy" | "medium" | "hard";
    timeMinutes: number;
    calories: number;
    servings: number;
    ingredients: string[];
    instructions: string[];
    tags: string[];
    rating: number;
    ownerId: mongoose.Types.ObjectId;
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
    updatedAt: NativeDate;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    title: string;
    description: string;
    fullDescription: string;
    image: string;
    images: string[];
    cuisine: string;
    difficulty: "easy" | "medium" | "hard";
    timeMinutes: number;
    calories: number;
    servings: number;
    ingredients: string[];
    instructions: string[];
    tags: string[];
    rating: number;
    ownerId: mongoose.Types.ObjectId;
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
    updatedAt: NativeDate;
}, {}, {
    timestamps: {
        createdAt: true;
        updatedAt: true;
    };
}> & {
    title: string;
    description: string;
    fullDescription: string;
    image: string;
    images: string[];
    cuisine: string;
    difficulty: "easy" | "medium" | "hard";
    timeMinutes: number;
    calories: number;
    servings: number;
    ingredients: string[];
    instructions: string[];
    tags: string[];
    rating: number;
    ownerId: mongoose.Types.ObjectId;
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
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: {
        createdAt: true;
        updatedAt: true;
    };
}, {
    title: string;
    description: string;
    fullDescription: string;
    image: string;
    images: string[];
    cuisine: string;
    difficulty: "easy" | "medium" | "hard";
    timeMinutes: number;
    calories: number;
    servings: number;
    ingredients: string[];
    instructions: string[];
    tags: string[];
    rating: number;
    ownerId: mongoose.Types.ObjectId;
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
    updatedAt: NativeDate;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    title: string;
    description: string;
    fullDescription: string;
    image: string;
    images: string[];
    cuisine: string;
    difficulty: "easy" | "medium" | "hard";
    timeMinutes: number;
    calories: number;
    servings: number;
    ingredients: string[];
    instructions: string[];
    tags: string[];
    rating: number;
    ownerId: mongoose.Types.ObjectId;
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
    updatedAt: NativeDate;
}>, {}, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
    timestamps: {
        createdAt: true;
        updatedAt: true;
    };
}>> & mongoose.FlatRecord<{
    title: string;
    description: string;
    fullDescription: string;
    image: string;
    images: string[];
    cuisine: string;
    difficulty: "easy" | "medium" | "hard";
    timeMinutes: number;
    calories: number;
    servings: number;
    ingredients: string[];
    instructions: string[];
    tags: string[];
    rating: number;
    ownerId: mongoose.Types.ObjectId;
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
    updatedAt: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export {};
