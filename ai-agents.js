const OpenAI = require ("openai")
require('dotenv').config()

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  
  
  apiKey: process.env.OPENROUTER_API_KEY,
})

async function main() {
  const completion = await openai.chat.completions.create({
    model: "stepfun/step-3.5-flash:free",
    messages: [
      { role: "user", content: "What is agentic AI?" }
    ],
  })

  console.log(completion.choices[0].message.content)
}


const analyzeGoal = async() =>{
    const goalText = "learn python";
    
    const durationDays = "7";

    const prompt = `User wants to ${goalText} within ${durationDays} days.
      create a structured learning/execution plan.
    `
    try{
        const completion = await openai.chat.completions.create({
    model: "stepfun/step-3.5-flash:free",
    messages: [
      { role: "user", content: prompt }
    ],
  })

  console.log(completion.choices[0].message.content)
    }catch(err){
        console.error(err)
    }


}

analyzeGoal();