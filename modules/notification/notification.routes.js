import { Router } from "express";
import { tokenValidation } from "../../middleware/tokenValidation.js";
import { allNotifications } from "./notification.controller.js";

const notificationRoutes = Router();


notificationRoutes.get("/all" , tokenValidation , allNotifications)

export default notificationRoutes;