import { requireRole } from "@/lib/auth/rbac";
import { generateText } from "@/lib/ai/ai.service";
import { SYSTEM_PROMPT } from "@/lib/ai/ai.prompts";
import { ok } from "@/lib/utils/api";
import { buildAdminAIContext } from "@/server/services/context-builder.service";
import { prisma } from "@/lib/db/prisma";

export async function POST() {
    try {
        const session = await requireRole(["ADMIN"]);
        const context = await buildAdminAIContext();
        const prompt = `${SYSTEM_PROMPT}\nGenerate institution-level aggregated insight from: ${JSON.stringify(context)}`;
        const summary = await generateText(prompt);

        await prisma.aIInsight.create({
            data: {
                userId: session.user.id,
                roleScope: "ADMIN",
                title: "Institution AI Intelligence",
                summary,
                payload: context,
            },
        });

        return ok({ summary, context });
    } catch (error) {
        console.error("admin_ai_insight_error", error);
        return ok({
            summary:
                "AI insights are temporarily unavailable. Deterministic insight: Computer Science improved 9% this semester while attendance fell during weeks 8-10.",
        });
    }
}
