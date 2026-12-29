import jwt from "jsonwebtoken";
import User from "../models/User.js";

export function checktoken(req,res,next){
      const header  = req.headers.authorization;
      if(!header){
        return res.status(401).json({message :"Please log in first"});
      }
      const token = header.split(" ")[1];

      try{
        const data =jwt.verify(token, process.env.JWT_SECRET);
        req.userId = data.id;
        next();
      }catch(error){
        return res.status(401).json({message:"Please log in first"});
      }
     
}
     export async function checkadmin(req,res,next){
        const user = await User.findById(req.userId);

        if(!user||user.role!=="admin"){
          return res.status(403).json({mesaage:"Only admin is allowed"})
        }
        next();
        }