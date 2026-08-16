import { requireRole } from "@/lib/auth/rbac";
import { ok, serverError, unauthorized } from "@/lib/utils/api";
import { getStudentAssignmentsData } from "@/server/services/student.service";

export async function GET() {
    try {
        const session = await requireRole(["STUDENT"]);
        const data = await getStudentAssignmentsData(session.user.id);
        if (!data) return unauthorized();
        return ok(data);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
