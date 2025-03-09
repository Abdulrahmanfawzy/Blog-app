import { Router } from "express";
import {
  addBlogController,
  addLikeController,
  allBlogsForUserController,
  deleteBlogController,
  disLikeController,
  getBlogController,
  updateBlogController,
  uploadImageController,
} from "./blog.controller.js";
import { tokenValidation } from "../../middleware/tokenValidation.js";
import { blogValidation } from "../../middleware/blogValidation.js";
import { multerFun } from "../../services/multer.js";
import { imageValidation } from "../../middleware/imageValidation.js";
import { cloudnairy } from "../../services/cloudnairy.js";
const blogRoutes = Router();
const upload = multerFun();

blogRoutes.post(
  "/upload",
  tokenValidation,
  upload.single("image"),
  imageValidation,
  cloudnairy,
  uploadImageController
);
blogRoutes.get("/allblogs", tokenValidation, allBlogsForUserController);
blogRoutes.post("/addblog", tokenValidation, blogValidation, addBlogController);
blogRoutes.get("/getblog/:blogId", getBlogController);
blogRoutes.post("/addlike/:blogId", tokenValidation, addLikeController);
blogRoutes.post("/dislike/:blogId", tokenValidation, disLikeController);
blogRoutes.delete("/delete/:blogId", tokenValidation, deleteBlogController);
blogRoutes.put(
  "/update/:blogId",
  tokenValidation,
  blogValidation,
  updateBlogController
);

export default blogRoutes;
