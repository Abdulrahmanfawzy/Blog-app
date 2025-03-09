import { Router } from "express";
import { tokenValidation } from "../../middleware/tokenValidation.js";
import {
  addCommentController,
  deleteCommentController,
  updateCommentController,
} from "./comment.controller.js";
import { commentValidation } from "../../middleware/commentValidation.js";

const commentRoutes = Router();

commentRoutes.post(
  "/addComment/:blogId",
  tokenValidation,
  addCommentController
);
commentRoutes.delete(
  "/deleteComment/:commentId",
  tokenValidation,
  deleteCommentController
);
commentRoutes.put(
  "/updateComment/:commentId",
  tokenValidation,
  commentValidation,
  updateCommentController
);

export default commentRoutes;
