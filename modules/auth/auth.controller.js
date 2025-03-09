import userModel from "../../DB/models/user.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import sendEmail from "../../services/sendEmail.js";

export const signupController = async (req,res)=>{
    try{
        const {username , email , password} = req.body;
        const emailValid = await userModel.findOne({email});
        
        if(emailValid){
            return res.status(400).json({"message": "Email is used!"});
        }
        
        // crypt password
        const hashPass = bcryptjs.hashSync(password , +process.env.SALT);
        const insertUser = await userModel({username,email,password: hashPass});
        const userSaved = await insertUser.save();

        // create token for send in email when confirm
        const token = jwt.sign({id: userSaved._id},process.env.signupTokenKey)        

        // send email for verify
        sendEmail(email , username , token);
        
        res.status(200).json({"message":"you registered successfully, please confirm your password" , userSaved})

    }
    catch(err){
        console.log(err);
    }
}

export const confirmController = async (req,res)=>{
    try{

        const {token} = req.query;
        const decode = jwt.verify(token,process.env.signupTokenKey);
        const user = await userModel.findById(decode.id);

        if(!user){
            return res.status(400).json({"message": "token is not valid"});
        }

        const updateIsConfirmed = await userModel.findByIdAndUpdate(user._id , {
            isConfirmed: true
        },{new: true});
        res.redirect("http://localhost:4200/api/v1/login?verified=true");
    }
    catch(err){
        res.status(400).json({"message" : "error" , err});
    }
}

export const loginController = async (req,res)=>{

    try{
        const {email,password} = req.body;
        const user = await userModel.findOne({email});

        if(!user){
            return res.status(400).json({"message": "you have to sign up first"})
        }

        if(user.isConfirmed == false){
            return res.status(403).json({"message" : "you have to confirm your email first"});
        }

        const passHash = bcryptjs.compareSync(password , user.password);
        
        if(!passHash){
            return res.status(400).json({"message":"password is wrong"});
        }

        // new token for login
        const token = jwt.sign({id: user._id} , process.env.loginTokenKey);
        console.log(token);
        
        res.status(200).json({"message":"logged in success" , token})
    }
    catch(err){
        res.status(400).json({"message": "error catch" , err})
    }



}

export const updatePassController = async (req,res)=>{
    
    try{
        const {userId} = req;
        const {currentPass , newPass} = req.body;
        const user = await userModel.findById(userId);
        
        const decodePass = bcryptjs.compareSync(currentPass , user.password);
        if(!decodePass){
            return res.status(400).json({status: "Failed" , error: "current password is wrong"});
        }

        const hashNewPass = bcryptjs.hashSync(newPass , +process.env.SALT);

        const updateUserPass = await userModel.findByIdAndUpdate(userId , {
            password: hashNewPass
        },{new: true})

        res.status(200).json({status: "updated" , updateUserPass});
    }
    catch(err){
        res.status(400).json({status: "Failed" , error: err});
    }

}


