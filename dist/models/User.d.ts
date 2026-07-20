import mongoose, { type InferSchemaType } from "mongoose";
declare const userSchema: mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: {
        createdAt: true;
        updatedAt: false;
    };
}, {
    name: string;
    email: string;
    passwordHash?: string | null | undefined;
    googleId?: string | null | undefined;
    avatar?: string | null | undefined;
    createdAt: NativeDate;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    name: string;
    email: string;
    passwordHash?: string | null | undefined;
    googleId?: string | null | undefined;
    avatar?: string | null | undefined;
    createdAt: NativeDate;
}>, {}, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
    timestamps: {
        createdAt: true;
        updatedAt: false;
    };
}>> & mongoose.FlatRecord<{
    name: string;
    email: string;
    passwordHash?: string | null | undefined;
    googleId?: string | null | undefined;
    avatar?: string | null | undefined;
    createdAt: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export type UserDoc = InferSchemaType<typeof userSchema> & {
    _id: mongoose.Types.ObjectId;
};
export declare const User: mongoose.Model<{
    name: string;
    email: string;
    passwordHash?: string | null | undefined;
    googleId?: string | null | undefined;
    avatar?: string | null | undefined;
    createdAt: NativeDate;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    name: string;
    email: string;
    passwordHash?: string | null | undefined;
    googleId?: string | null | undefined;
    avatar?: string | null | undefined;
    createdAt: NativeDate;
}, {}, {
    timestamps: {
        createdAt: true;
        updatedAt: false;
    };
}> & {
    name: string;
    email: string;
    passwordHash?: string | null | undefined;
    googleId?: string | null | undefined;
    avatar?: string | null | undefined;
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
    name: string;
    email: string;
    passwordHash?: string | null | undefined;
    googleId?: string | null | undefined;
    avatar?: string | null | undefined;
    createdAt: NativeDate;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    name: string;
    email: string;
    passwordHash?: string | null | undefined;
    googleId?: string | null | undefined;
    avatar?: string | null | undefined;
    createdAt: NativeDate;
}>, {}, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
    timestamps: {
        createdAt: true;
        updatedAt: false;
    };
}>> & mongoose.FlatRecord<{
    name: string;
    email: string;
    passwordHash?: string | null | undefined;
    googleId?: string | null | undefined;
    avatar?: string | null | undefined;
    createdAt: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export {};
