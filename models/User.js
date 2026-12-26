import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    fullName: { type:String , required:true},
    email:{type:String, required:true, unique:true,lowercase:true,trim:true},
    mobile:{type:String, required:true,unique:true},
    location:{type:String,required:true},
    password:{type:String,required:true,select:false},
    role: { type: String, enum: ["candidate", "admin"], default: "candidate" },
})

export default mongoose.model("User",userSchema);