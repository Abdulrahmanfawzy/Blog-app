import { blogModel } from "../../DB/models/blog.model.js";

export const uploadImageController = async (req, res) => {
  try {
    res.status(200).json({
      message: "image uploaded successfully",
      url: req.file.cloudinaryUrl,
    });
  } catch (err) {
    res.status(400).json({ message: "error in uploading the image", err });
  }
};

export const addBlogController = async (req, res) => {
  try {
    const { title, description, url, category } = req.body;
    const { userId } = req;
    const addBlog = await blogModel({
      title,
      description,
      user_id: userId,
      image: url,
      category,
    });
    const blogSaved = await addBlog.save();
    res.status(200).json({ message: "Blog added successfully", blogSaved });
  } catch (err) {
    res.status(400).json({ message: "error", err });
  }
};

export const addLikeController = async (req, res) => {
  try {
    const { userId } = req;
    const { blogId } = req.params;
    const findBlog = await blogModel.findById(blogId);
    console.log(findBlog);
    if (!findBlog) {
      return res.status(400).json({ message: "invalid id" });
    }

    const likes = await blogModel.findByIdAndUpdate(
      blogId,
      {
        $addToSet: { likes: userId },
        $pull: { unlikes: userId },
        $inc: { totalCount: 1 },
      },
      { new: true }
    );

    res.status(200).json({ message: "liked success", likes });
  } catch (err) {
    res.status(400).json({ message: "error", err });
  }
};

export const disLikeController = async (req, res) => {
  try {
    const { userId } = req;
    const { blogId } = req.params;
    const findBlog = await blogModel.findById(blogId);
    if (!findBlog) {
      return res.status(400).json({ message: "invalid id" });
    }

    const dislike = await blogModel.findByIdAndUpdate(
      blogId,
      {
        $addToSet: { unlikes: userId },
        $pull: { likes: userId },
        $inc: { totalCount: -1 },
      },
      { new: true }
    );

    res.status(200).json({ message: "liked success", dislike });
  } catch (err) {
    res.status(400).json({ message: "error", err });
  }
};

export const allBlogsForUserController = async (req, res) => {
  try {
    const { userId } = req;
    const blogs = await blogModel.find({ user_id: userId }).populate({
      path: "comments",
    });
    res.status(200).json({ status: "success", data: blogs });
  } catch (err) {
    res.status(400).json({ message: "error", err });
  }
};

export const deleteBlogController = async (req, res) => {
  try {
    const { userId } = req;
    const { blogId } = req.params;
    const blog = await blogModel.findById(blogId);

    if (!blog) {
      return res
        .status(400)
        .json({ status: "failed", error: "invalid blog id" });
    }
    const getBlog = await blogModel.findByIdAndDelete(blogId, { new: true });
    res.status(200).json({ status: "success", getBlog });
  } catch (err) {
    res.status(400).json({ status: "failed", error: err });
  }
};

export const updateBlogController = async (req, res) => {
  try {
    const { blogId } = req.params;
    const { title, description, url } = req.body;
    const blog = await blogModel.findById(blogId);
    if (!blog) {
      return res
        .status(400)
        .json({ status: "failed", error: "blog id is invalid" });
    }
    const updateBlog = await blogModel.findByIdAndUpdate(
      blogId,
      { title, description, url },
      { new: true }
    );
    res.status(200).json({ status: "updated", data: updateBlog });
  } catch (err) {
    res.status(400).json({ status: "failed", error: "error", err });
  }
};

export const getBlogController = async (req, res) => {
  try {
    const { blogId } = req.params;
    const findBlog = await blogModel.findById(blogId);

    if (!findBlog) {
      return res
        .status(400)
        .json({ status: "failed", error: "blog id is invalid" });
    }
    const increaseReads = await blogModel.findByIdAndUpdate(
      blogId,
      {
        $inc: { reads: 1 },
      },
      { new: true }
    );

    res.status(200).json({ status: "success", data: findBlog });
  } catch (err) {
    res.status(400).json({ status: "failed", error: err });
  }
};
