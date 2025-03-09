import { blogModel } from "../../DB/models/blog.model.js";
import commentModel from "../../DB/models/comment.model.js";
import { notificationModel } from "../../DB/models/notification.model.js";

export const addCommentController = async (req, res) => {
  try {
    const { comment } = req.body;
    const { userId } = req;
    const { blogId } = req.params;
    const blog = await blogModel.findById(blogId);
    if (!blog) {
      return res.status(400).json({ message: "invalid blog id" });
    }
    const addComment = await commentModel({ comment, userId, blogId });
    const commentSaved = await addComment.save();
    const commentInBlog = await blogModel.findByIdAndUpdate(
      blogId,
      {
        $push: { comments: commentSaved._id },
      },
      { new: true }
    );

    const commentInNotification = await notificationModel.create({userId, actionId: commentSaved._id , action: "add comment"})

    res.status(200).json({ message: "comment added", commentInBlog });
  } catch (err) {
    res.status(400).json({ message: "error happend", err });
  }
};

export const deleteCommentController = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { userId } = req;
    const comment = await commentModel.findById(commentId);

    if (!comment) {
      return res.status(400).json({ message: "comment id is invalid" });
    }

    const deleteComment = await commentModel.findByIdAndDelete(commentId);
    res.status(200).json({ message: "comment deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: "error", err });
  }
};

export const updateCommentController = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { comment } = req.body;

    const commentCheck = await commentModel.findById(commentId);

    if (!commentCheck) {
      return res.status(400).json({ message: "comment id is not valid" });
    }

    const updateComment = await commentModel.findByIdAndUpdate(
      commentId,
      {
        comment,
      },
      { new: true }
    );

    res
      .status(200)
      .json({ message: "comment updated successfully", updateComment });
  } catch (err) {
    res.status(400).json({ message: "error", err });
  }
};
