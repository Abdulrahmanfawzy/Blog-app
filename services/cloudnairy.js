
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
    cloud_name: "dgdehviy0",
    api_key: process.env.cloudnary_api_key,
    api_secret: process.env.cloudnary_api_secret,
});

export const cloudnairy = async(req,res,next)=>{
    try{
        const result = await cloudinary.uploader.upload(req.file.path,{
            folder: "blog"
        })
        if(!result){
            return res.status(400).json({"message": "image is not uploaded"})
        }
        req.file.cloudinaryUrl = result.secure_url;
        next();
    }
    catch(err){
        res.status(400).json({"message" : "error" , err})
    }
    
}