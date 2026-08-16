import { generateText } from "@/lib/ai/ai.service";
import { chatPrompt, SYSTEM_PROMPT } from "@/lib/ai/ai.prompts";

export async function answerStudentQuestion(question: string, context: unknown) {
    try {
        const response = await generateText(`${SYSTEM_PROMPT}\n${chatPrompt(context, question)}`);
        return response.trim();
    } catch (error) {
        console.error("ai_chat_error", error);
        return "AI insights are temporarily unavailable. Please check your dashboards for the latest deterministic metrics.";
    }
}
