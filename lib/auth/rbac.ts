import { Role } from "@prisma/client";
import { auth } from "@/auth";

export async function requireAuth() {
    const session = await auth();
    if (!session?.user?.id) {
        throw new Error("UNAUTHORIZED");
    }
    return session;
}

export async function requireRole(roles: Role[]) {
    const session = await requireAuth();
    if (!roles.includes(session.user.role)) {
        throw new Error("FORBIDDEN");
    }
    return session;
}

export function canAccessRole(resourceRole: Role, actorRole: Role) {
    if (actorRole === Role.ADMIN) return true;
    return resourceRole === actorRole;
}
