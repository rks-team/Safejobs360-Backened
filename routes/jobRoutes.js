import {Router} from "express";
import { addJob,getJobs,getAllJobs,getjob } from "../controllers/jobcontroller.js";
import { checktoken,checkadmin } from "../middleware/authMiddleware.js";

const router = Router();
router.post("/",checktoken,checkadmin,addJob);
router.get("/", getJobs);
router.get("/admin",checktoken,checkadmin,getAllJobs);
router.get("/:id",getjob);

export default router;