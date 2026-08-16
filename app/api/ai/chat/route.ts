import { NextRequest } from "next/server";
import { requireRole } from "@/lib/auth/rbac";
import { answerStudentQuestion } from "@/lib/ai/ai.chat";
import { checkRateLimit } from "@/lib/utils/rate-limit";
import { badRequest, ok, serverError } from "@/lib/utils/api";
import { prisma } from "@/lib/db/prisma";
import { buildStudentAIContext } from "@/server/services/context-builder.service";

export async function POST(req: NextRequest) {
    try {
        const session = await requireRole(["STUDENT", "TEACHER", "ADMIN"]);

        const limiter = checkRateLimit(session.user.id, 20, 60_000);
        if (!limiter.allowed) return badRequest("Rate limit exceeded for AI chat");

        const body = await req.json();
        if (!body.message) return badRequest("message is required");

        const context =
            session.user.role === "STUDENT"
                ? await buildStudentAIContext(session.user.id)
                : session.user.role === "TEACHER"
                    ? { scope: "TEACHER" }
                    : { scope: "ADMIN" };

        const answer = await answerStudentQuestion(body.message, context);

        const conversation = await prisma.chatConversation.upsert({
            where: { id: body.conversationId ?? "" },
            update: { updatedAt: new Date() },
            create: {
                userId: session.user.id,
                title: "EduMind AI Chat",
            },
        });

        await prisma.chatMessage.createMany({
            data: [
                { conversationId: conversation.id, role: "user", content: body.message },
                { conversationId: conversation.id, role: "assistant", content: answer },
            ],
        });

        return ok({ conversationId: conversation.id, answer });
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
