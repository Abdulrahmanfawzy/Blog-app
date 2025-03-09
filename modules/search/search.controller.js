import { blogModel } from "../../DB/models/blog.model.js";
import userModel from "../../DB/models/user.model.js";

export const searchBlog = async (req, res) => {
  try {
    const { word } = req.params;
    const blog = await blogModel.find({
      title: { $regex: word, $options: "i" },
    });

    if (blog.length == 0) {
      return res
        .status(200)
        .json({ status: "success", data: "there are no blogs found" });
    }

    res.status(200).json({ status: "success", blog });
  } catch (err) {
    res.status(400).json({ status: "failed", error: err });
  }
};

export const searchUser = async (req, res) => {
  try {
    const { word } = req.params;
    const user = await userModel.find({
      title: { $regex: word, $options: "i" },
    });

    if (user.length == 0) {
      return res
        .status(200)
        .json({ status: "success", data: "there are no users found" });
    }

    res.status(200).json({ status: "success", user });
  } catch (err) {
    res.status(400).json({ status: "failed", error: err });
  }
};
