import { requireRole } from "@/lib/auth/rbac";
import { ok, serverError } from "@/lib/utils/api";
import { getTeacherDashboard } from "@/server/services/teacher.service";

export async function GET() {
    try {
        const session = await requireRole(["TEACHER"]);
        const data = await getTeacherDashboard(session.user.id);
        return ok(data);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
