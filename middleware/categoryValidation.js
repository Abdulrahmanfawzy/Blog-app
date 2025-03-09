import Joi from "joi";

export const categoryValidation = (req,res,next)=>{
    const schema = Joi.object({
        category: Joi.string().min(2).max(10).required().messages({
            "string.min": "min length is 3 characters",
            "string.max": "max length is 10 characters",
            "string.empty": "category is required"
        }),
    })
    const {error} = schema.validate(req.body , {abortEarly: false});
    if(error){
        return res.status(400).json({status: "failed" , error: error.details.map(el=>el.message.replaceAll('\"' , ""))})
    }
    next();
} 


