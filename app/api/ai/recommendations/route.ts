import { requireRole } from "@/lib/auth/rbac";
import { generateRecommendations } from "@/lib/ai/ai.recommendations";
import { prisma } from "@/lib/db/prisma";
import { ok, serverError } from "@/lib/utils/api";
import { buildStudentAIContext } from "@/server/services/context-builder.service";

export async function POST() {
    try {
        const session = await requireRole(["STUDENT"]);
        const context = await buildStudentAIContext(session.user.id);

        const result = await generateRecommendations(context);

        await prisma.aIRecommendation.createMany({
            data: result.recommendations.map((rec) => ({
                userId: session.user.id,
                title: rec.title,
                description: rec.description,
                priority: rec.priority,
                subject: rec.subject,
                reason: rec.reason,
                action: rec.action,
                estimatedTime: rec.estimatedTime,
                payload: rec,
            })),
        });

        return ok(result);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
