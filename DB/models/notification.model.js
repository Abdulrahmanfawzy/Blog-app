import { model, Schema, Types } from "mongoose";

const notificationSchema = Schema({
    userId: {
        type: String,
        ref: "user"
    },
    action: String,
    actionId: {
        type: Types.ObjectId,
        ref: "comment"
    },
    isRead: {
        type: Boolean,
        default: false
    }
},{timestamps: true})

export const notificationModel = model("notification" , notificationSchema);