import bcrypt from "bcrypt";
import User  from "../models/User.js"; 
import jwt from "jsonwebtoken";
export async function register(req,res){
 const{fullName,email,mobile,location,password}=req.body;

 if(!fullName||!email||!mobile||!location||!password){
    return res.status(400).json({message:"Please fill in all the details"});
 }
 const existingUser= await User.findOne({$or:[{email},{mobile}]});
 if(existingUser){
    return res.status(409).json({message:"This email or mobile number is already registered"});
 }
 const hashedPassword = await bcrypt.hash(password,10);
 const newUser = await User.create({
    fullName,
    email,
    mobile,
    location,
    password:hashedPassword,
 });
 return res.status(201).json({
    message:"Account Created",
    user:{
        id : newUser._id,
        fullName:newUser.fullName,
        email:newUser.email,
    },
 });
}
export async function login(req,res){
   const{emailOrMobile , password}=req.body;
   if(!emailOrMobile || !password){
      return res.status(400).json({message:"Please fill in all the details"});
   }
   const user = await User.findOne({
      $or:[{email:emailOrMobile},{mobile:emailOrMobile}],
       }).select("+password");
     if(!user){
      return res.status(401).json({message:"Wrong email or mobile number or password"});
     }
     const isMatch = await bcrypt.compare(password, user.password);
     if(!isMatch){
      return res.status(401).json({message:"Wrong email or mobile number or password"});
     }
     const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"7d"});

     return res.status(200).json({
      message:"Login successful",token,
      user:{
         id:user._id,
         fullName:user.fullName,
         email:user.email,
         role:user.role,
      },
     });

}
export async function getMe(req,res){
   const user = await User.findById(req.userId); 

   if(!user){
      return res.status(404).json({message:"User not found"});
   }
   return res.status(200).json({
      user:{
         id : user._id,
         fullName : user.fullName,
         email: user.email,
         mobile: user.mobile,
         location: user.location,
         role: user.role,

      },
   })
}
