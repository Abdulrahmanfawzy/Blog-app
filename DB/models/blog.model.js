import { model, Schema, Types } from "mongoose";

const blogSchema = Schema(
  {
    title: {
      type: String,
      required: true,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
    },
    user_id: {
      type: Types.ObjectId,
      ref: "user",
    },
    likes: [Types.ObjectId],
    unlikes: [Types.ObjectId],
    totalCount: {
      type: Number,
      default: 0,
    },
    comments: [{ type: Types.ObjectId, ref: "comment" }],
    category: {
      type: Types.ObjectId,
      ref: "category",
    },
    reads: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export const blogModel = model("blog", blogSchema);
