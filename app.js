import express from "express";
import cors from "cors";
import dbConnect from "./DB/connection.js";
import dotenv from "dotenv";
import Authroutes from "./modules/auth/auth.routes.js";
import blogRoutes from "./modules/blogs/blog.routes.js";
import commentRoutes from "./modules/comments/comment.routes.js";
import categoriesRoutes from "./modules/categories/category.routes.js";
import searchRoute from "./modules/search/search.routes.js";
import userRouter from "./modules/users/user.routes.js";
import notificationRoutes from "./modules/notification/notification.routes.js";
const app = express();
dotenv.config();

const apiVersion = "/api/v1";

app.use(cors());
app.use(express.json());

app.use(apiVersion, Authroutes);
app.use(apiVersion, blogRoutes);
app.use(apiVersion, commentRoutes);
app.use(apiVersion, categoriesRoutes);
app.use(apiVersion, searchRoute);
app.use(apiVersion, userRouter);
app.use(apiVersion, notificationRoutes);

app.all("*", (req, res) => {
  res.status(404).json({ status: "Not Found" });
});
dbConnect();

app.listen(4200, () => {
  console.log("listened");
});
