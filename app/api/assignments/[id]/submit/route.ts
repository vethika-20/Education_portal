import { promises as fs } from "node:fs";
import path from "node:path";
import { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireRole } from "@/lib/auth/rbac";
import { badRequest, ok, serverError } from "@/lib/utils/api";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "text/plain",
    "application/zip",
];

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await requireRole(["STUDENT"]);
        const student = await prisma.student.findUnique({ where: { userId: session.user.id } });
        if (!student) return badRequest("Student profile missing");

        const { id: assignmentId } = await params;
        const form = await req.formData();
        const file = form.get("file") as File | null;
        if (!file) return badRequest("File is required");

        if (file.size > MAX_FILE_SIZE) return badRequest("File exceeds 10MB limit");
        if (!ALLOWED_TYPES.includes(file.type)) return badRequest("Unsupported file type");

        const bytes = Buffer.from(await file.arrayBuffer());
        const fileName = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
        const uploadsDir = path.join(process.cwd(), "public", "uploads");
        await fs.mkdir(uploadsDir, { recursive: true });
        await fs.writeFile(path.join(uploadsDir, fileName), bytes);

        const submission = await prisma.assignmentSubmission.upsert({
            where: {
                assignmentId_studentId: {
                    assignmentId,
                    studentId: student.id,
                },
            },
            update: {
                fileUrl: `/uploads/${fileName}`,
                fileName: file.name,
                fileType: file.type,
                fileSize: file.size,
                submittedAt: new Date(),
                status: "SUBMITTED",
            },
            create: {
                assignmentId,
                studentId: student.id,
                fileUrl: `/uploads/${fileName}`,
                fileName: file.name,
                fileType: file.type,
                fileSize: file.size,
                submittedAt: new Date(),
                status: "SUBMITTED",
            },
        });

        return ok(submission);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
