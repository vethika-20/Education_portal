import { Role } from "@prisma/client";
import { auth } from "@/auth";

export async function getServerSessionUser() {
    const session = await auth();
    if (!session?.user) return null;
    return session.user;
}

export function isRole(role: Role, expected: Role[]) {
    return expected.includes(role);
}
