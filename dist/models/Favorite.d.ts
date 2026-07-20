import mongoose, { type InferSchemaType } from "mongoose";
declare const favoriteSchema: mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: {
        createdAt: true;
        updatedAt: false;
    };
}, {
    userId: mongoose.Types.ObjectId;
    recipeId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    userId: mongoose.Types.ObjectId;
    recipeId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
}>, {}, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
    timestamps: {
        createdAt: true;
        updatedAt: false;
    };
}>> & mongoose.FlatRecord<{
    userId: mongoose.Types.ObjectId;
    recipeId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export type FavoriteDoc = InferSchemaType<typeof favoriteSchema> & {
    _id: mongoose.Types.ObjectId;
};
export declare const Favorite: mongoose.Model<{
    userId: mongoose.Types.ObjectId;
    recipeId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    userId: mongoose.Types.ObjectId;
    recipeId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
}, {}, {
    timestamps: {
        createdAt: true;
        updatedAt: false;
    };
}> & {
    userId: mongoose.Types.ObjectId;
    recipeId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: {
        createdAt: true;
        updatedAt: false;
    };
}, {
    userId: mongoose.Types.ObjectId;
    recipeId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    userId: mongoose.Types.ObjectId;
    recipeId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
}>, {}, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
    timestamps: {
        createdAt: true;
        updatedAt: false;
    };
}>> & mongoose.FlatRecord<{
    userId: mongoose.Types.ObjectId;
    recipeId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export {};
