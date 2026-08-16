import { requireRole } from "@/lib/auth/rbac";
import { ok, serverError } from "@/lib/utils/api";
import { getAdminDashboard } from "@/server/services/admin.service";

export async function GET() {
    try {
        await requireRole(["ADMIN"]);
        const data = await getAdminDashboard();
        return ok(data);
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
