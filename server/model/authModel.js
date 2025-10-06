const mongoose=require('mongoose');
const bcrypt=require('bcrypt')
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"name is requires"],
        trim:true
    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:true,
        lowerCase:true,
        match: [/\S+@\S+\.\S+/, "Please enter a valid email"],
    },
    phone:{
        type:String,
        required:[true,"phone is required"],
        match: [/^[0-9]{10}$/, "Phone number must be 10 digits"],
    },
    password:{
        type:String,
        required:[true,"password is required"],
        minLength:[6,"password must have have 6 "]
    },
},
{timestamps:true},
);
// 🔒 Hash password before saving
userSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10); // 10 = salt rounds
  next();
});
userSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};
module.exports=mongoose.model("User",userSchema)