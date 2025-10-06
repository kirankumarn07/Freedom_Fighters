const User=require("../model/authModel")
const jwt=require('jsonwebtoken')

const generateToken=(id)=>{
 return jwt.sign({id},process.env.SECRET_KEY,{
    expiresIn:"1hr",
 });
};

exports.register=async(req,res)=>{
    try {
        //destructuring
        const{name,email,phone,password,confirmPassword}=req.body;
        //check password
        if(password !== confirmPassword){
         return   res.status(400).json({error:"password do not match"})
        }
        //saving new user
        const user=new User({name,email,phone,password});
        await user.save();

        res.status(201).json({
            message:"user register successfull",
            token:generateToken(user._id)
        });
    } catch (error) {
       return res.status(500).json({error:error.message});
    }
}

exports.login=async(req,res)=>{
    try {
        //destructuring what credentials need for login
        const {email,password}=req.body;
        //check user in db
        const user=await User.findOne({email}).select("+password");

        //if user not in db throws error
        if(!user){
          return  res.status(400).json({error:"invalid credentials"})
        }
        //check passwords are match or not
        const isMatch=await user.comparePassword(password);
        if(!isMatch){
          return  res.status(400).json({error:"invalid credentials"})
        }
        //after check all give login successfully
        res.json({
            message:"Login successfully",
            token:generateToken(user._id)
        });
    } catch (error) {
       return res.status(500).json({error:error.message})
    }
}

 

