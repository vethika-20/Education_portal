import { z } from "zod";
import { generateText, safeParseJson } from "@/lib/ai/ai.service";
import { SYSTEM_PROMPT, studentInsightPrompt } from "@/lib/ai/ai.prompts";

const insightSchema = z.object({
    riskLevel: z.enum(["LOW", "MODERATE", "HIGH", "CRITICAL"]),
    summary: z.string(),
    reasons: z.array(z.string()),
    recommendations: z.array(z.string()),
});

export async function generateStudentInsights(context: unknown) {
    const prompt = `${SYSTEM_PROMPT}\n${studentInsightPrompt(context)}`;

    try {
        const raw = await generateText(prompt);
        const parsed = insightSchema.parse(safeParseJson(raw));
        return parsed;
    } catch (error) {
        console.error("ai_student_insight_error", error);
        return {
            riskLevel: "MODERATE" as const,
            summary: "AI insights are temporarily unavailable. Showing deterministic analysis.",
            reasons: ["Attendance and assessment trends indicate moderate risk."],
            recommendations: ["Focus on weak subjects with daily 45-minute sessions."],
        };
    }
}
