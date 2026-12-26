import bcrypt from "bcrypt";
import User  from "../models/User.js"; 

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
