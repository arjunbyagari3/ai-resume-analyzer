

import express from "express";
import cors from "cors";
import dotenv from "dotenv";


import resumeRouts from './routes/resumeRoutes.js'


import connectDB from './config/db.js'

dotenv.config();

const app = express();


app.use(cors({
    origin:"*"
}))

app.use(express.json())


app.use("/api/resume", resumeRouts)


app.get("/",(req,res)=>{
    res.send("API Running...")
});

const PORT = 5000


app.listen(5000,()=>{
    console.log(`Server is running on port ${PORT}`)
})


connectDB();
