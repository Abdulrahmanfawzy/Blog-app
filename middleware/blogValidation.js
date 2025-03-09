import Joi from "joi";

export const blogValidation = (req,res,next)=>{
    const schema = Joi.object({
        title: Joi.string().min(5).required().messages({
            "string.min": "title must be greater than or equal 5 characters",
            "string.empty": "title is required"
        }),
        description: Joi.string().min(10).required().messages({
            "string.min": "description must be greater than or equal 10 characters",
            "string.empty": "description is required"
        }),
        url: Joi.string().required().messages({
            "string.empty":"url is required"
        }),
        category: Joi.string().required().messages({
            "string.empty": "category id is required"
        })
    })

    const {error} = schema.validate(req.body , {abortEarly: false});
    
    if(error){
        return res.status(400).json({"errors": error.details.map(err=>err.message.replaceAll('\"',""))})
    }

    next();
}