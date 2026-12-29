import mongoose, { Schema } from "mongoose";

const jobSchema = new mongoose.Schema(
    {
        title:{type:String, required:true, trim:true},
        company:{type:String, required:true, trim:true},
        location:{type:String, required:true, trim:true},
        experience:{type:String,required:true},
        ctc :{type:String, trim:true},
        description:{type:String, required:true},
    },
    {timestamps:true }
)

export default mongoose.model("Job",jobSchema);