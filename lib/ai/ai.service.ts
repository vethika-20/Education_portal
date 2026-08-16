import OpenAI from "openai";
import { GoogleGenAI } from "@google/genai";

export type AIProvider = "openai" | "gemini";

function getPreferredProvider(): AIProvider {
    if (process.env.OPENAI_API_KEY) return "openai";
    if (process.env.GEMINI_API_KEY) return "gemini";
    return "openai";
}

async function callOpenAI(prompt: string) {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
    });

    return response.choices[0]?.message?.content || "";
}

async function callGemini(prompt: string) {
    const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await client.models.generateContent({
        model: "gemini-2.0-flash",
        contents: prompt,
    });

    return response.text || "";
}

export async function generateText(prompt: string, provider = getPreferredProvider()) {
    if (provider === "openai") {
        if (!process.env.OPENAI_API_KEY) throw new Error("OPENAI_API_KEY missing");
        return callOpenAI(prompt);
    }

    if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY missing");
    return callGemini(prompt);
}

export function safeParseJson(text: string) {
    const cleaned = text.replace(/^```json/, "").replace(/```$/, "").trim();
    return JSON.parse(cleaned);
}
