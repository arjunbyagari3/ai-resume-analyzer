


import pdf from '@cedrugs/pdf-parse';

import { analyzeResume } from "../services/aiService.js";

import Resume from "../models/Resume.js"


// Upload + analyze + save 

export const uploadResume = async(req, res) =>{
    try{
        if(!req.file){
            return res.status(400).json({message:"No file uploaded"});
        }

        console.log("step 1 : file received ")


        // Extract PDF text

        const data = await pdf(req.file.buffer);
        console.log("step 2 pdf parsed ")

        const text = data.text
        console.log("text length",text.length)

        // AI analysis

        // const analysisText = await analyzeResume(text)

        let analysisText ;

        try{
            analysisText = await analyzeResume(text);
            console.log("step 3 AI response received")
        }catch(err){
            console.error("AI Error:",err);
                return res.status(500).json({
                    error: "AI failed",
                    details: err.message,
                })

            }


            const cleanedText = analysisText.match(/\{[\s\S]*\}/);

            if (!cleanedText){
                return res.status(500).json({
                    error: "Invalid AI Response",
                    raw: analysisText
                })
            }


            const analysis = JSON.parse(cleanedText[0])


            //  save to mongodb

            await Resume.create({
                text,
                score:analysis.score,
                strengths:analysis.strengths,
                weaknesses:analysis.weaknesses,
                suggestions:analysis.suggestions,

            });




        res.json({
            success : true,
            analysis,
        });
    }catch(error){
        console.error("Full Error:",error)
        res.status(500).json({error:error.message})
    }


    // console.log(req.file)
};


// get history 


export const getResumes = async (req,res) =>{
    try{
        const resumes = await Resume.find().sort({ createdAt : -1 });
        
        res.json({
            success:true,
            resumes,
        });

    }catch(error){

        console.log("Fetch error",error);
        res.status(500).json({error:error.message})

    }
}




