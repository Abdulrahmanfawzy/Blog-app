import mongoose, { model, Schema, Types } from "mongoose";

const schema = Schema({
  comment: {
    type: String,
    required: true,
  },
  userId: {
    type: Types.ObjectId,
    ref: "user",
  },
  blogId: {
    type: Types.ObjectId,
    ref: "blog",
  },
});

const commentModel = model("comment", schema);

export default commentModel;
