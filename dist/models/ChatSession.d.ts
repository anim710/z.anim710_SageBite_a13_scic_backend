import mongoose, { type InferSchemaType } from "mongoose";
declare const chatSessionSchema: mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: {
        createdAt: false;
        updatedAt: true;
    };
}, {
    userId: mongoose.Types.ObjectId;
    messages: mongoose.Types.DocumentArray<{
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }> & {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }>;
    updatedAt: NativeDate;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    userId: mongoose.Types.ObjectId;
    messages: mongoose.Types.DocumentArray<{
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }> & {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }>;
    updatedAt: NativeDate;
}>, {}, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
    timestamps: {
        createdAt: false;
        updatedAt: true;
    };
}>> & mongoose.FlatRecord<{
    userId: mongoose.Types.ObjectId;
    messages: mongoose.Types.DocumentArray<{
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }> & {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }>;
    updatedAt: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export type ChatSessionDoc = InferSchemaType<typeof chatSessionSchema> & {
    _id: mongoose.Types.ObjectId;
};
export declare const ChatSession: mongoose.Model<{
    userId: mongoose.Types.ObjectId;
    messages: mongoose.Types.DocumentArray<{
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }> & {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }>;
    updatedAt: NativeDate;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    userId: mongoose.Types.ObjectId;
    messages: mongoose.Types.DocumentArray<{
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }> & {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }>;
    updatedAt: NativeDate;
}, {}, {
    timestamps: {
        createdAt: false;
        updatedAt: true;
    };
}> & {
    userId: mongoose.Types.ObjectId;
    messages: mongoose.Types.DocumentArray<{
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }> & {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }>;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: {
        createdAt: false;
        updatedAt: true;
    };
}, {
    userId: mongoose.Types.ObjectId;
    messages: mongoose.Types.DocumentArray<{
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }> & {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }>;
    updatedAt: NativeDate;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    userId: mongoose.Types.ObjectId;
    messages: mongoose.Types.DocumentArray<{
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }> & {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }>;
    updatedAt: NativeDate;
}>, {}, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
    timestamps: {
        createdAt: false;
        updatedAt: true;
    };
}>> & mongoose.FlatRecord<{
    userId: mongoose.Types.ObjectId;
    messages: mongoose.Types.DocumentArray<{
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }> & {
        at: NativeDate;
        role: "user" | "assistant" | "system";
        content: string;
    }>;
    updatedAt: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export {};
