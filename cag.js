import fs from "fs"
import "dotenv/config"


const filePath = "./document.txt";
const fileContent = fs.readFileSync(filePath, "utf8");



async function getAnswerFromOpenAI(question , systemPrompt) {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "model": "gpt-4o-mini",
            "messages": [
                {
                    "role": "developer",
                    "content": systemPrompt
                },
                {
                    "role": "user",
                    "content": question
                }
            ]
        })
    })

    const data = await res.json();

    return {
        reply : data.choices[0].message.content,
        usage : data.usage
    }

}


const systemPrompt =  `You are a helpful assistant.
Answer questions ONLY based on the documents provided below.
If the answer is not found in the documents, say: "I don't have that information."
Be concise and accurate. <knowledge_base> ${fileContent}</knowledge_base>;`


const answer =  await getAnswerFromOpenAI("who made this file?" , systemPrompt);

console.log(answer);
