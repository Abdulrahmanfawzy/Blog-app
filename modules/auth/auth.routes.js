import {Router} from "express";
import { confirmController, loginController, signupController, updatePassController } from "./auth.controller.js";
import {signupValidation , loginValidation, updatePassValidation } from "../../middleware/authValidation.js";
import { tokenValidation } from "../../middleware/tokenValidation.js";

const Authroutes = Router();

Authroutes.post("/signup" , signupValidation , signupController)
Authroutes.get("/confirm" , confirmController)
Authroutes.post("/login" , loginValidation , loginController)
Authroutes.patch("/updatePass" , tokenValidation , updatePassValidation , updatePassController)

export default Authroutes; 