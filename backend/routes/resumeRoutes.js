

import express from 'express';


import upload from '../middleware/upload.js'

import { getResumes, uploadResume } from '../controllers/resumeController.js';


const router  = express.Router();



// upload and analyze 

router.post("/upload",upload.single("resume"), uploadResume);


// get history 

router.get("/history",getResumes)


export default router;

