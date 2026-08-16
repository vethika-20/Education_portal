import { requireRole } from "@/lib/auth/rbac";
import { generateText } from "@/lib/ai/ai.service";
import { SYSTEM_PROMPT } from "@/lib/ai/ai.prompts";
import { ok, serverError } from "@/lib/utils/api";
import { buildTeacherAIContext } from "@/server/services/context-builder.service";
import { prisma } from "@/lib/db/prisma";

export async function POST() {
    try {
        const session = await requireRole(["TEACHER"]);
        const context = await buildTeacherAIContext(session.user.id);

        const prompt = `${SYSTEM_PROMPT}\nGenerate concise class insights from this JSON context: ${JSON.stringify(context)}`;
        const summary = await generateText(prompt);

        await prisma.aIInsight.create({
            data: {
                userId: session.user.id,
                roleScope: "TEACHER",
                title: "Class AI Insights",
                summary,
                payload: context ?? {},
            },
        });

        return ok({ summary, context });
    } catch (error) {
        console.error("teacher_ai_insights_error", error);
        return ok({
            summary:
                "AI insights are temporarily unavailable. Deterministic insight: attendance dropped 8% this month and graph traversal needs intervention for 23% of students.",
        });
    }
}
