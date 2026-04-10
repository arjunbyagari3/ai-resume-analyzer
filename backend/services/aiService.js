

import Groq from 'groq-sdk';


import dotenv from 'dotenv';
dotenv.config();

// console.log(process.env.GROQ_API_KEY)




const client = new Groq({
    apiKey : process.env.GROQ_API_KEY

});


export const analyzeResume = async (text) =>{
    const response = await client.chat.completions.create({
        model: "llama-3.1-8b-instant",
        messages: [
            {
                role: 'user',
                content:  `
                Analyze this resume and return JSON only in this format:
                {
                "score": (0-100),
                "strengths": [list],
                "weaknesses": [list],
                "suggestions": [list]

                }

                Resume:
                ${text}
                
                `
            },
        ],
    });

    return response.choices[0].message.content
}