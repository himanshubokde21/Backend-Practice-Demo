import { GoogleGenAI } from "@google/genai"

const ai = new GoogleGenAI({apiKey: "API key here."})

async function aiResponse () {
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: "explain typescript in few words",
    })

    console.log(response.text)
}

aiResponse();