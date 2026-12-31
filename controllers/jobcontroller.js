import Job from "../models/job.js"
import { isValidObjectId } from "mongoose";

export async function addJob(req,res){
    const{title,company,category,location,jobType,mode,skills,education,minExperience,maxExperience,minCtc,maxCtc,status,description,openings,qualifications,responsibilities,showSalary,deadline,instructions}=req.body;
    // if(!title||!company||!category||!location||!description||minExperience==undefined||maxExperience==undefined){
    //     return res.status(400).json({message:"Please fill in all the details"});
    // }
    if(!title){
        return res.status(400).json({message: "Please enter a job title"});
    }
    if(status!=="Draft"&&(!company||!category||!location||!description||minExperience==undefined||maxExperience==undefined)){
        return res.status(400).json({message : "Please fill in all the details"});
    }
    const job= await Job.create({title,company,category,location,jobType,mode,skills,education,minExperience,maxExperience,minCtc,maxCtc,description,openings,qualifications,responsibilities,showSalary,deadline,instructions,status});
    return res.status(201).json({message:"Job been added",job});
}
   function hideSalary(job){
    const data = job.toObject();
    if(!data.showSalary){
        delete data.minCtc;
        delete data.maxCtc;
    }
    return data;
   }
export async function getJobs(req,res){
    const jobs = await Job.find({status:"Published"}).sort({createdAt:-1});
    return res.status(200).json({jobs:jobs.map(hideSalary)});
}
export async function getAllJobs(req,res){
    const jobs = await Job.find().sort({createdAt :-1});
    return res.status(200).json({jobs});
}

export async function  getjob(req,res){
    const {id}=req.params;
    if(!isValidObjectId(id)){
        return res.status(404).json({message:"Job not found"});
    }
    const job = await Job.findOne({_id:id, status:"Published"});
    if(!job){
        return res.status(404).json({message:"Job not found"});
    }
    return res.status(200).json({job:hideSalary(job)});
}