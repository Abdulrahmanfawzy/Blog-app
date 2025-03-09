import { populate } from "dotenv";
import { notificationModel } from "../../DB/models/notification.model.js";

export const allNotifications = async (req, res) => {
  try {
    const { userId } = req;
    const notifications = await notificationModel.find().populate({
      path: "actionId",
      populate: {
        path: "userId",
        select: "username email image",
      },
      populate: {
        path: "blogId",
        select: "title",
      },
    });
    res.status(200).json({ status: "success", data: notifications });
  } catch (err) {
    res.status(400).json({ status: "Failed", error: err });
  }
};


