import mongoose, { type InferSchemaType } from "mongoose";
declare const mealPlanSchema: mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: {
        createdAt: true;
        updatedAt: false;
    };
}, {
    params: any;
    userId: mongoose.Types.ObjectId;
    markdown: string;
    createdAt: NativeDate;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    params: any;
    userId: mongoose.Types.ObjectId;
    markdown: string;
    createdAt: NativeDate;
}>, {}, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
    timestamps: {
        createdAt: true;
        updatedAt: false;
    };
}>> & mongoose.FlatRecord<{
    params: any;
    userId: mongoose.Types.ObjectId;
    markdown: string;
    createdAt: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export type MealPlanDoc = InferSchemaType<typeof mealPlanSchema> & {
    _id: mongoose.Types.ObjectId;
};
export declare const MealPlan: mongoose.Model<{
    params: any;
    userId: mongoose.Types.ObjectId;
    markdown: string;
    createdAt: NativeDate;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    params: any;
    userId: mongoose.Types.ObjectId;
    markdown: string;
    createdAt: NativeDate;
}, {}, {
    timestamps: {
        createdAt: true;
        updatedAt: false;
    };
}> & {
    params: any;
    userId: mongoose.Types.ObjectId;
    markdown: string;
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
    params: any;
    userId: mongoose.Types.ObjectId;
    markdown: string;
    createdAt: NativeDate;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    params: any;
    userId: mongoose.Types.ObjectId;
    markdown: string;
    createdAt: NativeDate;
}>, {}, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
    timestamps: {
        createdAt: true;
        updatedAt: false;
    };
}>> & mongoose.FlatRecord<{
    params: any;
    userId: mongoose.Types.ObjectId;
    markdown: string;
    createdAt: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export {};
