import { Router } from "express";
import { addCategoryController } from "./category.controller.js";
import { tokenValidation } from "../../middleware/tokenValidation.js";
import { categoryValidation } from "../../middleware/categoryValidation.js";

const categoriesRoutes = Router();

categoriesRoutes.post("/category" , tokenValidation , categoryValidation , addCategoryController)

export default categoriesRoutes;
