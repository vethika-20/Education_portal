import { requireRole } from "@/lib/auth/rbac";
import { generateStudentInsights } from "@/lib/ai/ai.analytics";
import { prisma } from "@/lib/db/prisma";
import { ok, serverError } from "@/lib/utils/api";
import { buildStudentAIContext } from "@/server/services/context-builder.service";

export async function POST() {
    try {
        const session = await requireRole(["STUDENT"]);
        const context = await buildStudentAIContext(session.user.id);
        const result = await generateStudentInsights(context);

        const saved = await prisma.aIInsight.create({
            data: {
                userId: session.user.id,
                roleScope: "STUDENT",
                title: "Student AI insight",
                summary: result.summary,
                payload: result,
            },
        });

        return ok({ ...result, id: saved.id });
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
