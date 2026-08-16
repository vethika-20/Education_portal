import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db/prisma";
import { registerSchema } from "@/lib/validation/auth";
import { badRequest, created, serverError } from "@/lib/utils/api";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const parsed = registerSchema.safeParse(body);

        if (!parsed.success) {
            return badRequest(parsed.error.issues[0]?.message ?? "Invalid payload");
        }

        const exists = await prisma.user.findUnique({ where: { email: parsed.data.email } });
        if (exists) return badRequest("Email is already registered");

        const passwordHash = await bcrypt.hash(parsed.data.password, 12);
        const department = parsed.data.departmentCode
            ? await prisma.department.findUnique({ where: { code: parsed.data.departmentCode } })
            : null;

        const user = await prisma.user.create({
            data: {
                name: parsed.data.name,
                email: parsed.data.email,
                passwordHash,
                role: parsed.data.role,
                departmentId: department?.id,
            },
        });

        if (parsed.data.role === "STUDENT") {
            await prisma.student.create({
                data: {
                    userId: user.id,
                    studentId: `S-${Date.now().toString().slice(-6)}`,
                    semester: 1,
                    year: 1,
                },
            });
        }

        if (parsed.data.role === "TEACHER") {
            await prisma.teacher.create({
                data: {
                    userId: user.id,
                    employeeId: `T-${Date.now().toString().slice(-6)}`,
                    designation: "Lecturer",
                },
            });
        }

        if (parsed.data.role === "ADMIN") {
            await prisma.admin.create({ data: { userId: user.id } });
        }

        return created({ id: user.id, email: user.email, role: user.role });
    } catch (error) {
        console.error("register_error", error);
        return serverError();
    }
}
