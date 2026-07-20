import mongoose, { Schema, type InferSchemaType } from "mongoose";

const chatSessionSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    messages: [
      {
        role: { type: String, enum: ["user", "assistant", "system"], required: true },
        content: { type: String, required: true },
        at: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: { createdAt: false, updatedAt: true } }
);

export type ChatSessionDoc = InferSchemaType<typeof chatSessionSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const ChatSession = mongoose.model("ChatSession", chatSessionSchema);
