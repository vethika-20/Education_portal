import { z } from "zod";
import { generateText, safeParseJson } from "@/lib/ai/ai.service";
import { studyPlanPrompt, SYSTEM_PROMPT } from "@/lib/ai/ai.prompts";

const studyPlanSchema = z.object({
    plan: z.array(
        z.object({
            date: z.string(),
            subject: z.string(),
            topic: z.string(),
            durationMinutes: z.number(),
            priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
            task: z.string(),
        }),
    ),
});

export async function generateStudyPlan(context: unknown) {
    try {
        const raw = await generateText(`${SYSTEM_PROMPT}\n${studyPlanPrompt(context)}`);
        return studyPlanSchema.parse(safeParseJson(raw));
    } catch (error) {
        console.error("ai_study_plan_error", error);
        return {
            plan: [
                {
                    date: new Date().toISOString().slice(0, 10),
                    subject: "Mathematics",
                    topic: "Unit 3 revision",
                    durationMinutes: 45,
                    priority: "HIGH" as const,
                    task: "Solve 5 practice problems.",
                },
            ],
        };
    }
}
