import mongoose, { Schema } from "mongoose";
const notDraft = function(){return this.status !== "Draft";};

const jobSchema = new mongoose.Schema(
    {
        title:{type:String, required:true, trim:true},
        company:{type:String, required:notDraft, trim:true},
         category:{type:String, required:notDraft},
        location:{type:String, required:notDraft, trim:true},
        jobType:{type:String,enum:["Full-time","Part-time","Contract","Internship"],default:"Full-time"},
        mode:{type:String,enum:["On-site","Remote","Hybrid"],default:"Hybrid"},
        education:{type:String, default:"Graduate"},
        skills:{type:[String], default:[]},
         minExperience:{type:Number, required:true},
        maxExperience:{type:Number, required:true},
        minCtc:{type:Number},
        maxCtc:{type:Number},
        description:{type:String, required:notDraft},
        openings:{type:Number, min:1, default:1},
        qualifications:{type:String, default:""},
        responsibilities:{type:String, default:""},
        showSalary:{type:Boolean, default:true},
        deadline:{type:Date},
        instructions:{type:String, default:""},
      status:{type:String, enum:["Published","Draft","Archived","Closed"], default:"Published"},
    },
    {timestamps:true }
)

export default mongoose.model("Job",jobSchema);