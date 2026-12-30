import Job from "../models/job.js"

export async function addJob(req,res){
    const{title,company,category,location,jobType,mode,skills,education,minExperience,maxExperience,minCtc,maxCtc,status,description}=req.body;
    if(!title||!company||!category||!location||!description||minExperience==undefined||maxExperience==undefined){
        return res.status(400).json({message:"Please fill in all the details"});
    }
    const job= await Job.create({title,company,category,location,jobType,mode,skills,education,minExperience,maxExperience,minCtc,maxCtc,description,status});
    return res.status(201).json({message:"Job been added",job});
}
export async function getJobs(req,res){
    const jobs = await Job.find({status:"Published"}).sort({createdAt:-1});
    return res.status(200).json({jobs});
}
export async function getAllJobs(req,res){
    const jobs = await Job.find().sort({createdAt :-1});
    return res.status(200).json({jobs});
}