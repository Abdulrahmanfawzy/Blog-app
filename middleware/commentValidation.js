import Joi from "joi";

export const commentValidation = (req,res,next)=>{
    const schema = Joi.object({
        comment: Joi.string().required().messages({
            "string.empty": "title is required"
        }),
    })

    const {error} = schema.validate(req.body , {abortEarly: false});
    
    if(error){
        return res.status(400).json({"errors": error.details.map(err=>err.message.replaceAll('\"',""))})
    }

    next();
}