import { model, Schema, Types } from "mongoose";

const categorySchema = Schema({
    category: {
        type: String,
        required: true
    },
    userId: {
        type: Types.ObjectId,
        ref: "user"
    }
})

export const categoryModel = model("category" , categorySchema)