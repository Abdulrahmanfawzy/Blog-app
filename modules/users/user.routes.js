import { Router } from "express";
import { addFollowerController, deleteFollowerController } from "./user.controller.js";
import { tokenValidation } from "../../middleware/tokenValidation.js";

const userRouter = Router();


userRouter.post("/addFollower/:id" , tokenValidation , addFollowerController);
userRouter.delete("/deleteFollower/:id" , tokenValidation , deleteFollowerController);
userRouter.post("/profile" , tokenValidation , deleteFollowerController);


export default userRouter;
