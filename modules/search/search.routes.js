import { Router } from "express";
import { searchBlog, searchUser } from "./search.controller.js";

const searchRoute = Router();

searchRoute.get("/searchBlog/:word", searchBlog);
searchRoute.get("/searchUser/:word", searchUser);

export default searchRoute;
