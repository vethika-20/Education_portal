import { requireRole } from "@/lib/auth/rbac";
import { ok, serverError } from "@/lib/utils/api";
import { getStudentInsightsData } from "@/server/services/student.service";

export async function GET() {
    try {
        const session = await requireRole(["STUDENT"]);
        const data = await getStudentInsightsData(session.user.id);
        return ok(data);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
