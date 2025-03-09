import { categoryModel } from "../../DB/models/category.model.js";

export const addCategoryController = async (req,res)=>{
    try{
        const {category} = req.body;
        const {userId} = req;
        const addCategory = await categoryModel.create({category , userId});
        res.status(200).json({status: "category added" , data: addCategory});
    }
    catch(err){
        res.status(400).json({status: "failed" , error: err});
    }
}
