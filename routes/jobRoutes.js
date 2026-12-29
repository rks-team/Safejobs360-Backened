import {Router} from "express";
import { addJob } from "../controllers/jobcontroller.js";
import { checktoken,checkadmin } from "../middleware/authMiddleware.js";

const router = Router();
router.post("/",checktoken,checkadmin,addJob);

export default router;