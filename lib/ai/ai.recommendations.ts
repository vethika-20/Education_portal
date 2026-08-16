import { z } from "zod";
import { generateText, safeParseJson } from "@/lib/ai/ai.service";
import { recommendationPrompt, SYSTEM_PROMPT } from "@/lib/ai/ai.prompts";

const recommendationSchema = z.object({
    recommendations: z.array(
        z.object({
            title: z.string(),
            description: z.string(),
            priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
            subject: z.string(),
            reason: z.string(),
            action: z.string(),
            estimatedTime: z.string(),
        }),
    ),
});

export async function generateRecommendations(context: unknown) {
    try {
        const raw = await generateText(`${SYSTEM_PROMPT}\n${recommendationPrompt(context)}`);
        return recommendationSchema.parse(safeParseJson(raw));
    } catch (error) {
        console.error("ai_recommendation_error", error);
        return {
            recommendations: [
                {
                    title: "Prioritize weak subject revision",
                    description: "Dedicate focused time to the weakest subject before the next exam.",
                    priority: "HIGH" as const,
                    subject: "Mathematics",
                    reason: "Low assessment average and attendance decline.",
                    action: "Complete 5 guided practice problems and one mock test.",
                    estimatedTime: "45 min/day for 7 days",
                },
            ],
        };
    }
}
