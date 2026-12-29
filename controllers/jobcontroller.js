import Job from "../models/job.js"

export async function addJob(req,res){
    const{title,company,location,experience,ctc,description}=req.body;
    if(!title||!company||!location||!experience||!description){
        return res.status(400).json({message:"Please fill in all the details"});
    }
    const job= await Job.create({title,company,location,experience,ctc,description});
    return res.status(201).json({message:"Job been added",job});
}
export async function getJobs(req,res){
    const jobs = await Job.find().sort({createdAt:-1});
    return res.status(200).json({jobs});
}