import jwt from "jsonwebtoken";
import userModel from "../DB/models/user.model.js";

export const tokenValidation = async (req,res,next)=>{
    try{    
        const {authorization} = req.headers;

        if(!authorization){
            return res.status(400).json({"message" : "token required"})
        }
        
        const token = authorization.split(" ")[1];
        
        const decode = jwt.verify(token , process.env.loginTokenKey);
        
        if(!decode){
            return res.status(400).json({"message" : "invalid token"});
        }
        const user = await userModel.findById(decode.id);
        if(!user){
            return res.status(400).json({"message" : "invalid user"});
        }
        
        req.userId = user._id;
    
        next();
    }
    catch(err){
        res.status(400).json({status: "failed" , err});
    }
}