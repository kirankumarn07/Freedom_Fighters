const jwt=require('jsonwebtoken')
const User =require('../model/authModel')

//create protect function
const protect=async(req,res,next)=>{
let token;

if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
    try {
        //get token spllit like arrays
        token=req.headers.authorization.split(" ")[1];
        //verify token
        const decoded=jwt.verify(token,process.env.SECRET_KEY)
        //atttach user to req
        req.user =await User.findById(decoded.id).select("-password")
        next();
    } catch (error) {
        return res.status(400).json({error:"Not authorized,token failed"});
    }
}
if(!token){
    return res.status(500).json({error:"Not Authorized, no token"})
}
}
module.exports=protect;