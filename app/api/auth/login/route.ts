import { NextRequest } from "next/server";
import { prisma } from "@/lib/db/prisma";
import bcrypt from "bcryptjs";
import { badRequest, ok } from "@/lib/utils/api";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { email, password } = body;

        const dbUrlPrefix = process.env.DATABASE_URL ? process.env.DATABASE_URL.substring(0, 35) + "..." : "MISSING";

        if (!email || !password) return badRequest(`Email and password required (DB: ${dbUrlPrefix})`);

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return badRequest(`User not found for email: ${email} (DB Host: ${dbUrlPrefix})`);

        const isValid = await bcrypt.compare(password, user.passwordHash);
        if (!isValid) return badRequest(`Invalid password for user: ${email}`);

        return ok({ message: "Login successful", role: user.role, dbHost: dbUrlPrefix });
    } catch (error: any) {
        const dbUrlPrefix = process.env.DATABASE_URL ? process.env.DATABASE_URL.substring(0, 35) + "..." : "MISSING";
        console.error("login_error", error);
        return badRequest(`DB Error: ${error?.message || "Unknown error"} (DB Host: ${dbUrlPrefix})`);
    }
}
